import { DEFAULT_TABLE_PAGE_NUMBER, DEFAULT_TABLE_PAGE_SIZE } from "../commons/constants/table";
import { axiosHttp } from "../api/axiosHttp";

export const libraryApi = {
  getBooks: async (page = DEFAULT_TABLE_PAGE_NUMBER, size = DEFAULT_TABLE_PAGE_SIZE) => {
    const res = await axiosHttp.get("/book", { params: { page, size } });
    return res.data;
  },

  getBookById: async (id: number) => {
    const res = await axiosHttp.get(`/book/${id}`);
    return res.data;
  },

   getPage: async (id: number, page: number, format?: string) => {
    const res = await axiosHttp.get(`/book/${id}/page/${page}/${format}`);
    return res.data;
  },
};
