enum Rules {
  admin = "Admin",
  normal = "Normal",
}

interface IManager {
  listDatas: () => User[];
  createAccount: (user: User) => string;
  updateAccount: (id: string, user: User) => string;
  resetPassword: (email: string, newPassword: string) => string;
}

class User {
  constructor(
    public id: string,
    public name: string,
    public email: string,
    public password: string,
    public rule: Rules
  ) {}
}

class ManagerUser implements IManager {
  private users: User[] = [];

  listDatas(): User[] {
    return this.users;
  }

  createAccount(user: User): string {
    const userExists = this.users.find((user) => user.email == user.email);

    if (userExists) {
      return `Esse email ja foi cadastrado`;
    }

    this.users.push(...this.users, user);

    return "Usuario cadastrado com sucesso";
  }

  updateAccount(id: string, user: User): string {
    const userExists = this.users.filter((u) => u.id == id);

    if (!userExists) {
      return `ID invalido`;
    }

    this.users.map((u) => {
      u.id = id;
      u.name = user.name;
      u.email = user.email;
      u.password = user.password;
      u.rule = user.rule;
    });

    return "Conta atualizada com sucesso";
  }

  resetPassword(email: string, newPassword: string): string {
    const userEmail = this.users.filter((user) => user.email == email);

    if (!userEmail) {
      return `Esse email nao existe`;
    }

    userEmail.map((u) => (u.password = newPassword));

    return "A sua nova senha e";
  }
}

const manUser = new ManagerUser();

const juelson = new User(
  "",
  "Juelson junior",
  "juelson@gmail.com",
  "12345",
  Rules.normal
);

const jose = new User(
  "",
  "Jose junior",
  "juelson@gmail.com",
  "12345",
  Rules.admin
);

manUser.createAccount(juelson);
manUser.createAccount(jose);

console.log("Usuarios", manUser.listDatas());
