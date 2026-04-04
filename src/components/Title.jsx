function Title(props) {
  return (
    <h1
      {...props}
      className="w-full text-white text-4xl font-bold text-center font-[Rajdhani]"
    >
      {props.children}
    </h1>
  );
}

export default Title;
