import axios from "axios";

const API = axios.create({ baseURL: "/api" });
API.interceptors.request.use((c) => {
  const t = localStorage.getItem("token");
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});

export const authAPI     = { login: (d) => API.post("/auth/login", d), register: (d) => API.post("/auth/register", d) };
export const productAPI  = {
  getAll: ()       => API.get("/products"),
  getOne: (id)     => API.get(`/products/${id}`),
  create: (d)      => API.post("/products", d),
  update: (id, d)  => API.put(`/products/${id}`, d),
  remove: (id)     => API.delete(`/products/${id}`),
  getCategories: () => API.get("/products/categories"),
};
export const customerAPI = {
  getAll:  (s)    => API.get("/customers", { params: { search: s } }),
  getOne:  (id)   => API.get(`/customers/${id}`),
  create:  (d)    => API.post("/customers", d),
  update:  (id,d) => API.put(`/customers/${id}`, d),
  remove:  (id)   => API.delete(`/customers/${id}`),
};
export const salesAPI    = {
  getAll: ()    => API.get("/sales"),
  create: (d)   => API.post("/sales", d),
  remove: (id)  => API.delete(`/sales/${id}`),
};
export const reportAPI   = {
  dashboard:  ()       => API.get("/reports/dashboard"),
  daily:      (date)   => API.get("/reports/daily",    { params: { date } }),
  monthly:    (s,e)    => API.get("/reports/monthly",  { params: { start_date:s, end_date:e } }),
  stock:      ()       => API.get("/reports/stock"),
  customer:   (cid)    => API.get("/reports/customer", { params: { customer_id: cid } }),
};
export default API;
