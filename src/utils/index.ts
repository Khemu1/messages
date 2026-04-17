import { writeFile, mkdir, readFile } from 'fs/promises';
import { dirname, join } from 'path';
type Message = { id: string; content: string };

export const checkFileExists = async (): Promise<Record<string, Message>> => {
  const filePath = join(process.cwd(), 'messages.json');
  const dir = dirname(filePath);

  await mkdir(dir, { recursive: true });

  try {
    await writeFile(filePath, '{}', { flag: 'wx' });
    return {};
  } catch (err: any) {
    console.log('error code ', err.code);
    if (err.code != 'EEXIST') throw err;

    const file = await readFile(filePath, 'utf-8');

    try {
      const parsed = JSON.parse(file);

      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed;
      }

      return {};
    } catch {
      return {};
    }
  }
};

export const updateFile = async (data: Record<string, Message>) => {
  const filePath = join(process.cwd(), 'messages.json');
  await writeFile(filePath, JSON.stringify(data, null, 2));
};
