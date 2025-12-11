import axios from "axios";

export default axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    key: 'da3d977371fe445ba71bbcc86d890781'
  }
})