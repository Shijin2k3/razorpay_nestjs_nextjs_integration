import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;
@Schema({ timestamps: true })
export class Product {
  @Prop({ type: String, required: true })
  title: string;
  @Prop({ type: Number, required: true })
  price: number;
  @Prop({ type: String, required: false })
  razorpay_payment_id: string;
  @Prop({ type: String, required: false })
  razorpay_order_id: string;
  @Prop({ type: String, required: false })
  razorpay_signature: string;
  @Prop({ type: Number, required: true })
  qty: number;
  @Prop({ type: Boolean, default: false })
  isComplete: boolean;
  @Prop({ type: String, required: true })
  order_id: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
