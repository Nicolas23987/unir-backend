import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { University } from './entities/university.entity';
import { CreateUniversityDto } from './dto/create-university.dto';
import { UpdateUniversityDto } from './dto/update-university.dto';

@Injectable()
export class UniversityService {

  constructor(
    @InjectRepository(University)
    private readonly universityRepository: Repository<University>,
  ) { }

  async create(createUniversityDto: CreateUniversityDto) {
    const university = this.universityRepository.create(createUniversityDto);
    return await this.universityRepository.save(university);
  }

  async findAll() {
    return await this.universityRepository.find({
      relations: ['gates', 'area'],
    });
  }
  
  async findOne(id: string) {
    return await this.universityRepository.findOne({
      where: { id },
      relations: ['university_gate', 'university_area'],
    });
  }

  async update(id: string, updateUniversityDto: UpdateUniversityDto) {
    await this.universityRepository.update(id, updateUniversityDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    return await this.universityRepository.delete(id);
  }
}