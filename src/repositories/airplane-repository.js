import CrudRepository from "./crud-repository.js";

class AirplaneRepository extends CrudRepository {
  constructor(model) {
    super(model);
  }
}

export default AirplaneRepository;
