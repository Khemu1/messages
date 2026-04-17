import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  NotFoundException,
} from '@nestjs/common';
import { CreateMessageDto } from './dtos/create-message.dto';
import { checkFileExists } from '../utils';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
  constructor(public messagesServices: MessagesService) {}

  @Get()
  async getMessages() {
    const data = await checkFileExists();
    return data;
  }
  @Post()
  async createMessage(@Body() body: CreateMessageDto) {
    return await this.messagesServices.create(body.message);
  }
  @Get('/:id')
  async getHello(@Param('id') id: string) {
    const msg = await this.messagesServices.findOne(id);
    if (!msg) throw new NotFoundException('Your message does not exist');
    return msg;
  }
}
