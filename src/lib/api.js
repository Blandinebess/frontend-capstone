const BASE_URL = "http://localhost:3001";

// Generic API functions
export async function get(endpoint) {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw { payload: error };
  }

  return res.json();
}

export async function post(endpoint, data) {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw { payload: error };
  }

  return res.json();
}

export async function put(endpoint, data) {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw { payload: error };
  }

  return res.json();
}

export async function del(endpoint) {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw { payload: error };
  }

  return res.json();
}

// ✅ Inventory functions
export async function fetchProducts() {
  return get("/inventory");
}

export async function addProduct(product) {
  return post("/inventory", product);
}

export async function updateProduct(product) {
  return put(`/inventory/${product.product_id}`, product);
}

export async function deleteProduct(id) {
  return del(`/inventory/${id}`);
}

// ✅ Customer functions
export async function fetchCustomers() {
  return get("/customers");
}

export async function addCustomer(customer) {
  return post("/customers", customer);
}

export async function updateCustomer(customer) {
  return put(`/customers/${customer.customer_id}`, customer);
}

export async function deleteCustomer(id) {
  return del(`/customers/${id}`);
}

// ✅ Sales functions
export async function createSale(sale) {
  return post("/sales", sale); // { customer_id, total_amount }
}

export async function addSaleItems(sale_id, items) {
  return post(`/sales/${sale_id}/items`, { items }); // [{ product_id, quantity }]
}

export async function fetchSales() {
  return get("/sales");
}

export async function fetchSalesSummary() {
  return get("/sales/summary");
}

// ✅ Image upload helper
export async function uploadImage(endpoint, file) {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: formData,
  });

  if (!res.ok) {
    const error = await res.json();
    throw { payload: error };
  }

  return res.json();
}
