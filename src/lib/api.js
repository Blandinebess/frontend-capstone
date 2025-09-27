const BASE_URL = "http://localhost:3001";

// Generic API functions
export async function post(endpoint, data) {
  const token = localStorage.getItem("token");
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

export async function get(endpoint) {
  const token = localStorage.getItem("token");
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

export async function put(endpoint, data) {
  const token = localStorage.getItem("token");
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
  const token = localStorage.getItem("token");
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

// File upload function
export async function uploadFile(endpoint, file) {
  const token = localStorage.getItem("token");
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

// Inventory functions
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

export async function uploadProductImage(productId, file) {
  return uploadFile(`/inventory/${productId}/upload-picture`, file);
}

export async function fetchInventoryValue() {
  return get("/inventory/value");
}

export async function fetchTopProducts() {
  return get("/inventory/top/units");
}

export async function fetchLowStock(threshold = 10) {
  return get(`/inventory/low-stock/${threshold}`);
}

// Customer functions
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

export async function uploadCustomerImage(customerId, file) {
  return uploadFile(`/customers/${customerId}/upload-picture`, file);
}

// Sales functions
export async function fetchSales() {
  return get("/sales");
}

export async function createSale(saleData) {
  return post("/sales", saleData);
}

export async function addSaleItems(saleId, items) {
  return post(`/sales/${saleId}/items`, { items });
}

export async function fetchSalesSummary() {
  return get("/sales/summary");
}

// Dashboard stats
export async function fetchDashboardStats() {
  return get("/dashboard/stats");
}
