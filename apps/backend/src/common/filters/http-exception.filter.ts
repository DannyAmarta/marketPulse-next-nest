import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { GqlArgumentsHost } from '@nestjs/graphql';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const gqlHost = GqlArgumentsHost.create(host);
    const ctx = gqlHost.getContext();
    const res = ctx?.res;

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error'

    if(exception instanceof HttpException){
        status = exception.getStatus();
        const response = exception.getResponse();
        message = 
            typeof response === 'string'
            ? response
            : (response as any).message || message
    }

    console.error('Error : ', exception)

    return{
        status,
        message
    }
  }
}
