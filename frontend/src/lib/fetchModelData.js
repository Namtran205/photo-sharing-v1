const BASE_URL = process.env.REACT_APP_API_URL || '';

export async function fetchModel(url) {
  try {
    const response = await fetch(`${BASE_URL}${url}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("fetchModel error:", error);
    throw error;
  }
}

export async function fetchUserList() {
  return fetchModel('/user/list');
}

export async function fetchUser(userId) {
  return fetchModel(`/user/${userId}`);
}

export async function fetchUserPhotos(userId) {
  return fetchModel(`/photosOfUser/${userId}`);
}

export async function fetchSchemaInfo() {
  return fetchModel('/test/info');
}

export default fetchModel;
