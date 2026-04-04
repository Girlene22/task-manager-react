function Button(props) {
  return (
    <button
      {...props}
      className="bg-[#997988]/50
      border border-white/30
      text-white font-medium
      p-2 rounded-md
hover:bg-purple-950
hover:border-white/80
      transition-all duration-200
      hover:scale-[1.02]
      active:scale-[0.98]"
    >
      {props.children}
    </button>
  );
}

export default Button;
