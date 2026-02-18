let users = [{
  id:1, name:"Fatima", email:"fatima@gmail.com"
}]

export async function GET() {
  return Response.json(users);
}

export async function POST(request: Request) {
  const body = await request.json();

  const newUser = {
    id: users.length + 1,
    name: body.name,
    email: body.email,
  };

  users.push(newUser);

  return Response.json(newUser);
}

export async function DELETE(request: Request) {
  const body = await request.json();
  const id = body.id;

  users = users.filter((user) => user.id !== id);

  return Response.json({ message: "User deleted" });
}

export async function PUT(request: Request) {
  const body = await request.json();
  const { id, name, email } = body;

  users = users.map((user) =>
    user.id === id ? { ...user, name, email } : user
  );

  return Response.json({ message: "User updated" });
}
