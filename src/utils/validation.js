const mailFormat =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const asciiFormat = /^[\x00-\x7F]*$/;

/**
 * Function that checks if the email is valid
 * @param email string that will be checked
 * @returns undefined if the email is valid, otherwise a string with an error message
 */
export function checkEmail(email) {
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
export function checkPassword(password) {
  if (password.length < 8) {
    return "Minimum 8 characters required!";
  }
  return undefined;
}

/**
 * Function that checks if the username is acceptable
 * @param username string that will be checked
 * @returns an empty string if the username is valid, otherwise a string with an error message
 */
export function checkUsername(username) {
  if (username.length < 3) {
    return "Minimum 3 characters required!";
  } else if (username.length > 99) {
    return "Maximum 99 characters!";
  } else if (!asciiFormat.test(username)) {
    return "Only ASCII characters allowed!";
  }
  return undefined;
}
