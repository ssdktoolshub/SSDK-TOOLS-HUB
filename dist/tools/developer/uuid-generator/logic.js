// SSDK Tool Logic - UUID Generator
export function validate(inputs) {
  return true;
}

export async function execute(inputs) {
  let count = parseInt(inputs.count) || 5;
  if (count > 1000) count = 1000;
  if (count < 1) count = 1;
  
  const isUppercase = inputs.uppercase;
  const noHyphens = inputs.noHyphens;
  
  let uuids = [];
  for (let i = 0; i < count; i++) {
    let uuid = (typeof crypto !== 'undefined' && crypto.randomUUID) 
      ? crypto.randomUUID() 
      : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
          const r = Math.random() * 16 | 0;
          const v = c === 'x' ? r : (r & 0x3 | 0x8);
          return v.toString(16);
        });
        
    if (isUppercase) uuid = uuid.toUpperCase();
    if (noHyphens) uuid = uuid.replace(/-/g, '');
    
    uuids.push(uuid);
  }
  
  return {
    toolOutput: uuids.join('\n')
  };
}