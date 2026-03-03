import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { ResponseBuilder } from '../interfaces/response.interface';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      
      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object' && 'message' in exceptionResponse) {
        message = Array.isArray((exceptionResponse as any).message)
          ? (exceptionResponse as any).message.join(', ')
          : (exceptionResponse as any).message;
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    // 将HTTP状态码转换为业务错误码
    const code = this.mapHttpStatusToCode(status);

    response.status(status).json(ResponseBuilder.error(code, message));
  }

  private mapHttpStatusToCode(status: number): number {
    const codeMap = {
      [HttpStatus.BAD_REQUEST]: 400,
      [HttpStatus.UNAUTHORIZED]: 401,
      [HttpStatus.FORBIDDEN]: 403,
      [HttpStatus.NOT_FOUND]: 404,
      [HttpStatus.CONFLICT]: 409,
      [HttpStatus.UNPROCESSABLE_ENTITY]: 422,
      [HttpStatus.TOO_MANY_REQUESTS]: 429,
      [HttpStatus.INTERNAL_SERVER_ERROR]: 500,
      [HttpStatus.SERVICE_UNAVAILABLE]: 503,
    };

    return codeMap[status] || status;
  }
}