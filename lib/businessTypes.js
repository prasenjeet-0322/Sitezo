export const businessTypes = [
  // User can paste new templates here later
];

export const getPlaceholderData = (businessTypeId, sectionType) => {
  const typeConfig = businessTypes.find(b => b.id === businessTypeId);
  
  if (typeConfig && typeConfig.defaults && typeConfig.defaults[sectionType]) {
    return {
      variant: typeConfig.defaults[sectionType].variant,
      data: { ...typeConfig.defaults[sectionType].data, _isPlaceholder: true }
    };
  }

  // Pure dynamic fallback for AI / Empty state
  return {
    variant: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
    data: { _isPlaceholder: true }
  };
};
