import { Injectable } from '@nestjs/common';
import { checkFileExists, updateFile } from '../utils';

@Injectable()
export class MessagesRepository {
  async findOne(id: string) {
    const data = await checkFileExists();
    return data[id] || null;
  }

  async findAll() {
    const data = await checkFileExists();
    return data;
  }

  async create(message: string) {
    const data = await checkFileExists();

    const id = Date.now().toString();
    data[id] = { id, content: message };

    await updateFile(data);
  }
}
