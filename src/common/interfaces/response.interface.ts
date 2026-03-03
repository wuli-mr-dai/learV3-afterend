export interface ResponseData<T = any> {
  code: number;
  success: boolean;
  data: T;
  message?: string;
}

export class ResponseBuilder {
  static success<T>(data: T, message?: string): ResponseData<T> {
    return {
      code: 0,
      success: true,
      data,
      message: message || '操作成功',
    };
  }

  static error(code: number, message: string): ResponseData<null> {
    return {
      code,
      success: false,
      data: null,
      message,
    };
  }

  static pagination<T>(data: T, total: number, page: number, limit: number): ResponseData<{
    list: T;
    total: number;
    page: number;
    limit: number;
    pages: number;
  }> {
    return {
      code: 0,
      success: true,
      data: {
        list: data,
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
      message: '获取成功',
    };
  }
}