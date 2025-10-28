class CallResponse {
  constructor(command, phone) {
    this.command = command;
    this.data = { phone: phone };
  }
}

module.exports = CallResponse;