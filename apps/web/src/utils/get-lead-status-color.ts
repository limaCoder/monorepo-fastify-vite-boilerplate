const getLeadStatusColor = (status: string) => {
  const statusColors = {
    Unqualified: 'bg-red-100 text-red-800 hover:bg-red-200',
    Qualified: 'bg-green-100 text-green-800 hover:bg-green-200',
    Contacted: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
    New: 'bg-gray-300 text-gray-800 hover:bg-gray-200',
  };

  return statusColors[status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800';
};

export { getLeadStatusColor };
