export const ValidateEmail = (email: string) => {
  let error = false;
  let message = '';
  const regexp =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  if (email == '') {
    message = 'Email address must be entered.';
    error = true;
    return {error, message};
  } else if (!regexp.test(email)) {
    message = 'Enter valid email address.';
    error = true;
    return {error, message};
  } else {
    return {error, message};
  }
};

export const RequiredField = (fieldName: string, fieldValue: string) => {
  let error = false;
  let message = '';
  if (fieldValue == '') {
    message = `${fieldName} must be entered.`;
    error = true;
    return {error, message};
  }
  return {error, message};
};

export const ConfirmPassword = (password: string, confirm: string) => {
  let error = false;
  let message = '';
  if (password !== confirm) {
    message = `Passwords don't match.`;
    error = true;
    return {error, message};
  }
  return {error, message};
};

export const PasswordValidation = (password: string) => {
  let error = false;
  let message = '';
  if (password.length < 6) {
    message = 'Password needs a minimum of 6 characters. ';
    error = true;
    return {error, message};
  } else if (password.search(/[a-z]/) == -1) {
    message = 'Password needs at least one lower case letter. ';
    error = true;
    return {error, message};
  } else if (password.search(/[A-Z]/) == -1) {
    message = 'Password needs at least one upper case letter. ';
    error = true;
    return {error, message};
  } else if (password.search(/[0-9]/) == -1) {
    message = 'Password needs a number.';
    error = true;
    return {error, message};
  } else {
    return {error, message};
  }
};

export const LengthWithRequired = (
  fieldValue: string,
  fieldName: string,
  length: number,
) => {
  let error = false;
  let message = '';
  if (fieldValue == '') {
    message = `${fieldName} must be entered.`;
    error = true;
    return {error, message};
  } else if (fieldValue.length < length) {
    message = `${fieldName} a minimum of ${length} characters. `;
    error = true;
    return {error, message};
  }
  return {error, message};
};
