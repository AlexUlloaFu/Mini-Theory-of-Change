interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`bg-white rounded-xl shadow-md border border-gray p-6 ${className} `}>
      {children}
    </div>
  );
}
