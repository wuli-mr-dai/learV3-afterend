import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseBuilder } from '../interfaces/response.interface';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        const ctx = context.switchToHttp();
        const response = ctx.getResponse();
        
        // 如果已经是统一响应格式，直接返回
        if (data && typeof data === 'object' && 'code' in data && 'success' in data) {
          return data;
        }
        
        // 处理分页数据
        if (data && typeof data === 'object' && 'list' in data && 'total' in data) {
          return ResponseBuilder.pagination(
            data.list,
            data.total,
            data.page || 1,
            data.limit || 10,
          );
        }
        
        // 普通数据
        return ResponseBuilder.success(data);
      }),
    );
  }
}