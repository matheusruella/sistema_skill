export const saveData = (key, value) => {
    localStorage.setItem(key,JSON.stringify(value));
};

export function getData(key) {
  const value = localStorage.getItem(key);
  try {
    
    if (value && (value.startsWith("{") || value.startsWith("["))) {
      return JSON.parse(value);
    }
    return value; 
  } catch (e) {
    return value;
  }
}

export const removeData = (key) =>{
    localStorage.removeItem(key);
};