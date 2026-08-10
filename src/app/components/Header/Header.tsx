import Image from "next/image";

export const Header = () => {
  return (
    <header className="w-full h-20 shadow-2xl shadow-amber-600  p-10 flex justify-start items-center bg-black">
      <Image src="/todo-app.jpg" alt="task manager logo" width={100} height={100} className="w-24 h-24 object-contain"/>
      <h1 className="text-amber-100 text-4xl"><span className="text-amber-600">T</span>ask Manager</h1>
    </header>
  );
};
