function Input(props) {
  return (
    <input
      type={props.type}
      placeholder={props.placeholder}
      className="border border-purple-900 outline-blue-600 px-4 py-2 rounded-md bg-white "
      value={props.value}
      onChange={props.onChange}
    ></input>
  );
}
export default Input;
