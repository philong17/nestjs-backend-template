import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { IApiResponse } from '../interfaces/api-response.interface';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    this.logger.error(
      `HTTP Status: ${status} Error: ${JSON.stringify(exceptionResponse)} Path: ${request.url}`,
      exception.stack,
    );

    let message = 'An error occurred';
    let errors: string[] | undefined;

    if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
      if ('message' in exceptionResponse && Array.isArray((exceptionResponse as any).message)) {
        message = (exceptionResponse as any).error || 'Validation failed';
        errors = (exceptionResponse as any).message;
      } else if ('message' in exceptionResponse) {
        message = (exceptionResponse as any).message;
      }
      if ('errors' in exceptionResponse && Array.isArray((exceptionResponse as any).errors)) {
        errors = (exceptionResponse as any).errors;
      }
    } else if (typeof exceptionResponse === 'string') {
      message = exceptionResponse;
    }

    const apiResponse: IApiResponse<null> = {
      status: status,
      message: message,
      data: null,
      errors: errors || [],
      metadata: {
        timestamp: new Date().toISOString(),
        path: request.url,
        environment: process.env.NODE_ENV || 'development',
      },
    };

    response.status(status).json(apiResponse);
  }
}
