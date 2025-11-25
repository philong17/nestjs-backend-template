import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IApiResponse } from '../interfaces/api-response.interface';

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, IApiResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<IApiResponse<T>> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const now = Date.now();

    return next.handle().pipe(
      map((responseData: any) => {
        if (responseData?.statusCode) {
          response.statusCode = responseData.statusCode;
        }

        const message = responseData?.message || 'Success';
        const actualData = responseData?.data || (responseData?.statusCode ? null : responseData);

        const result: Partial<IApiResponse<any>> = {
          status: response.statusCode,
          message: message,
          data: actualData,
          errors: responseData?.errors || [],
          metadata: {
            timestamp: new Date(now).toISOString(),
            path: request.url,
            environment: process.env.NODE_ENV || 'development',
          },
        };

        if (responseData?.pagination) {
          result.pagination = responseData.pagination;
        }

        return result as IApiResponse<T>;
      }),
    );
  }
}
