const ActivationFormSkeleton = () => {
  return (
    <div className="px-6 pb-6 md:pb-10 md:px-10 animate-pulse">
      {/* Heading */}
      <div className="h-8 md:h-10 w-64 bg-gray-200 rounded mb-3" />
      <div className="h-4 w-80 bg-gray-200 rounded mb-8" />

      {/* Registration type */}
      <div className="grid grid-cols-12 gap-4 mb-6">
        <div className="col-span-12">
          <div className="h-20 w-full bg-gray-200 rounded-lg" />
        </div>
      </div>

      {/* Personal information */}
      <div className="grid grid-cols-12 gap-4">
        {/* Title */}
        <div className="col-span-2 lg:col-span-1">
          <div className="h-5 w-12 bg-gray-200 rounded mb-2" />
          <div className="h-12 w-full bg-gray-200 rounded-lg" />
        </div>

        {/* First name */}
        <div className="col-span-10 lg:col-span-5">
          <div className="h-5 w-24 bg-gray-200 rounded mb-2" />
          <div className="h-12 w-full bg-gray-200 rounded-lg" />
        </div>

        {/* Last name */}
        <div className="col-span-12 lg:col-span-6">
          <div className="h-5 w-24 bg-gray-200 rounded mb-2" />
          <div className="h-12 w-full bg-gray-200 rounded-lg" />
        </div>

        {/* ID Type */}
        <div className="col-span-12">
          <div className="h-5 w-20 bg-gray-200 rounded mb-2" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="h-12 bg-gray-200 rounded-lg" />
            <div className="h-12 bg-gray-200 rounded-lg" />
          </div>
        </div>

        {/* ID */}
        <div className="col-span-12 mb-4">
          <div className="h-5 w-28 bg-gray-200 rounded mb-2" />
          <div className="h-12 w-full bg-gray-200 rounded-lg" />
        </div>
      </div>

      {/* Contact + Address */}
      <div className="grid grid-cols-12 gap-4 pb-2">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="col-span-12 lg:col-span-6">
            <div className="h-5 w-28 bg-gray-200 rounded mb-2" />
            <div className="h-12 w-full bg-gray-200 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Info box */}
      <div className="mt-4 h-16 w-full bg-gray-200 rounded-lg" />

      {/* Buttons */}
      <div className="flex flex-col-reverse lg:flex-row gap-4 mt-6">
        <div className="h-12 w-full lg:w-32 bg-gray-200 rounded-lg" />
        <div className="h-12 w-full lg:w-40 bg-gray-200 rounded-lg" />
      </div>
    </div>
  );
};

export default ActivationFormSkeleton;