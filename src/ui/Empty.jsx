function Empty({ resourseName }) {
  return (
    <div className="flex gap-x-1">
      <p className="text-secondary-900">{resourseName} </p>
      <p className="text-secondary-900">یافت نشد.</p>
    </div>
  );
}

export default Empty;
