import { BadRequestException, Injectable } from '@nestjs/common';
import { Product } from './models/Product.model';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RazorpayService } from './helper';
import crypto from 'crypto';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class AppService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<Product>,
    private readonly razorpayService: RazorpayService,
    private readonly configService: ConfigService,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  async createPayment(body: any) {
    const razorpayInstance = this.razorpayService.getInstance();
    //const product = await this.productModel.create(body);
    const order = await razorpayInstance.orders.create({
      amount: body.amount * 100,
      currency: body.currency,
      payment_capture: true,
      notes: {
        merchant_order_id: JSON.stringify(body.product),
      },
    });
    await this.productModel.create({
      title: body.product.name,
      price: body.product.amount,
      razorpay_order_id: '',
      razorpay_payment_id: '',
      razorpay_signature: '',
      qty: 1,
      order_id: order.id,
    });
    return { order, message: 'Payment created successfully' };
  }

  async paymentSuccess(body: any) {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return {
        url: `http://localhost:5173/failed?order_id=${razorpay_order_id}&payment_id=${razorpay_payment_id}&signature=${razorpay_signature}`,
        message: 'Payment failed',
      };
    }
    const generateSignature = crypto
      .createHmac('sha256', this.secretKey)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generateSignature !== razorpay_signature) {
      return {
        url: `http://localhost:5173/failed?order_id=${razorpay_order_id}`,
        message: 'Payment failed',
      };
    }

    const product = await this.productModel.findOneAndUpdate(
      { order_id: razorpay_order_id },
      {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        isComplete: true,
      },
    );

    return {
      url: `http://localhost:5173/success?order_id=${razorpay_order_id}&payment_id=${razorpay_payment_id}&signature=${razorpay_signature}`,
      message: 'Payment success',
    };
  }

  private get secretKey(): string {
    return (
      this.configService.get<string>('RAZORPAY_SECRET_KEY') ||
      process.env.RAZORPAY_SECRET_KEY ||
      ''
    );
  }
}
