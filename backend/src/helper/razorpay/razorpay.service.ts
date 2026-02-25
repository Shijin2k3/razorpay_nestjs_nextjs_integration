import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Razorpay from 'razorpay';

@Injectable()
export class RazorpayService {
  private razorpay: Razorpay;

  constructor(private configService: ConfigService) {
    this.razorpay = new Razorpay({
      key_id: this.configService.get<string>('RAZORPAY_KEY'),
      key_secret: this.configService.get<string>('RAZORPAY_SECRET_KEY'),
    });
  }
  getInstance() {
    return this.razorpay;
  }
}
