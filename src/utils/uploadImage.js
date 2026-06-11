export async function uploadImage(file) {
  if (!file) return null;
  return URL.createObjectURL(file);
}
