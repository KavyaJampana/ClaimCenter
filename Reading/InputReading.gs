package Reading

uses java.text.SimpleDateFormat

class InputReading {
  static function readInputString(prompt : String) : String {
    print(prompt)
    var reader = new java.io.BufferedReader(new java.io.InputStreamReader(java.lang.System.in))
    return reader.readLine()
  }
  static function readInputInt(prompt : String) : int {
    var input = readInputString(prompt)
    return java.lang.Integer.parseInt(input)

  }
  static function readInputBool(prompt : String) : boolean {
    var input = readInputString(prompt).toLowerCase()
    return input == "true" or input == "yes" or input == "1"
  }
  static function readDate(prompt : String) : Date {
    print(prompt)
    var reader = new java.io.BufferedReader(new java.io.InputStreamReader(java.lang.System.in))
    var input = reader.readLine()
    var format = new SimpleDateFormat("yyyy-MM-dd")  // e.g., 2025-07-30
    return format.parse(input)
  }

}