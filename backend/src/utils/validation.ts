const mailFormat =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const asciiFormat = /^[\x00-\x7F]*$/;

/**
 * Function that checks if the email is valid
 * @param email string that will be checked
 * @returns undefined if the email is valid, otherwise a string with an error message
 */
export function checkEmail(email: string): string | undefined {
  if (!mailFormat.test(email)) {
    return "No valid email address!";
  } else if (email.length > 99) {
    return "Maximum 99 characters!";
  }
  return undefined;
}

/**
 * Function that checks if the password is acceptable
 * @param password string that will be checked
 * @returns an empty string if the password is valid, otherwise a string with an error message
 */
export function checkPassword(password: string): string | undefined {
  if (password.length < 8) {
    return "Minimum 8 characters required!";
  }
  return undefined;
}

/**
 * Function that checks if the name is acceptable
 * @param name string that will be checked
 * @returns an empty string if the name is valid, otherwise a string with an error message
 */
export function checkName(name: string): string | undefined {
  if (name.length < 3) {
    return "Minimum 3 characters required!";
  } else if (!asciiFormat.test(name)) {
    return "Only ASCII characters allowed!";
  }
  return undefined;
}
