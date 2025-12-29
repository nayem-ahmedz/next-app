interface User{
  name: string;
  age: number;
  id: number;
}
export default function Home() {
  const name : string = 'Nayem Ahmed';
  const user : User = {
    name: 'Nayem', age: 5, id: 1
  }
  const handleClick = () : void  => {
    console.log('clicked');
  }
  return (
    <section>
      <h1>Welcome to Next Js</h1>
      <button className="btn btn-primary">Primary</button>
      <ul>
        <li>{user.name}</li>
      </ul>
    </section>
  );
}
