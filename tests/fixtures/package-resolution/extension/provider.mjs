export class Echo {
  id() {
    return "package-resolution-smoke";
  }

  async callApi(prompt) {
    return { output: prompt };
  }
}
