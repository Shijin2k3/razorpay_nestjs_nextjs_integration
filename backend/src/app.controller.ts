import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('create-payment')
  createPayment(@Body() body: any) {
    return this.appService.createPayment(body);
  }

  @Post('payment-success')
  async paymentSuccess(@Body() body: any, @Res() res: Response) {
    const result = await this.appService.paymentSuccess(body);
    return res.redirect(result.url);
  }
}
