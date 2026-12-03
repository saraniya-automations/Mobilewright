function greet(name: string): string {
  return 'Hello, ' + name;
}

function isValidPassword(password: string): boolean {
  if (password.length >= 8) {
    return true;
  } else {
    return false;
  }
}

console.log(greet('Sara'));
console.log(isValidPassword('password123'));
console.log(isValidPassword('abc'));