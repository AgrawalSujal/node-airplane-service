import config from "../config/index.js";

const logger = config.logger;

class CrudRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data) {
    try {
      const response = await this.model.create(data);
      return response;
    } catch (error) {
      logger.error("Something went wrong in the Crud Repository Layer");
      throw error;
    }
  }

  async destroy(data) {
    try {
      const response = await this.model.destroy({
        where: {
          id: data,
        },
      });
    } catch (error) {
      logger.error("Something went wrong in the Crud Repository Layer");
      throw error;
    }
  }

  async get(data) {
    try {
      const response = await this.model.findByPk(data);
      return response;
    } catch (error) {
      logger.error("Something went wrong in the Crud Repository Layer");
      throw error;
    }
  }
  async getAll(data) {
    try {
      const response = await this.model.findAll(data);
      return response;
    } catch (error) {
      logger.error("Something went wrong in the Crud Repository Layer");
      throw error;
    }
  }

  async update(id, data) {
    try {
      const response = await this.model.update(data, {
        where: {
          id: id,
        },
      });
    } catch (error) {
      logger.error("Something went wrong in the Crud Repository Layer");
      throw error;
    }
  }
}

export default CrudRepository;
