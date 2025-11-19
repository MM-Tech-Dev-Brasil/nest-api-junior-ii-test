import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFlavorDto } from './dto/create-flavor.dto';
import { UpdateFlavorDto } from './dto/update-flavor.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FlavorService {
  constructor(private readonly prisma: PrismaService) {}

  create(createFlavorDto: CreateFlavorDto) {
    return this.prisma.flavor.create({
      data: createFlavorDto,
    });
  }

  findAll() {
    return this.prisma.flavor.findMany();
  }

  async findOne(id: number) {
    const flavor = await this.prisma.flavor.findUnique({ where: { id } });

    if (!flavor) {
      throw new NotFoundException(`Flavor ${id} not found`);
    }

    return flavor;
  }

  async update(id: number, updateFlavorDto: UpdateFlavorDto) {
    await this.findOne(id);

    return this.prisma.flavor.update({
      where: { id },
      data: updateFlavorDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.flavor.delete({
      where: { id },
    });
  }
}
