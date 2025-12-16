import { Test, TestingModule } from '@nestjs/testing';
import { UsinemakninraouensController } from './usinemakninraouens.controller';

describe('UsinemakninraouensController', () => {
  let controller: UsinemakninraouensController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsinemakninraouensController],
    }).compile();

    controller = module.get<UsinemakninraouensController>(UsinemakninraouensController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
