
import TermekModell from "../models/termekModel.js";
import { expect, jest, test } from "@jest/globals";

const termekController = {
    async getAll(req, res) {
        try {
            const products = await termekModelMock.getAll();
            res.status(200).json(products);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },
    async getById(req, res) {
        try {
            const product = await termekModelMock.getById(req.params.id);
            if (product) {
                res.status(200).json(product);
            } else {
                res.status(404).json({ error: 'Product not found' });
            }
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
}}
const termekModelMock = {
    getAll: jest.fn(),
    getById: jest.fn(),
    create: jest.fn()
}
jest.unstable_mockModule("../models/termekModel.js",()=>({
    default: termekModelMock
}))
const createResponse = () => {
    const res = {
        status: jest.fn(),
        json: jest.fn(),
    };
    res.status.mockReturnValue(res)
    res.json.mockReturnValue(res)
    return res
}


test("Get All", async () => {
    const products = [{id: 1, nev: 'Keyboard'}]
    termekModelMock.getAll.mockResolvedValue(products);
    const res = createResponse();

    await termekController.getAll({
        params: {}},res);
    
    expect(termekModelMock.getAll).toHaveBeenCalledTimes(1);
    expect(res.json).toHaveBeenCalledWith(products);
    expect(res.status).toHaveBeenCalledWith(200);
});

test("get by id", async () => {
    const product = {id: 1, nev: 'Keyboard'};
    termekModelMock.getById.mockResolvedValue(product);
    const res = createResponse();

    await termekController.getById({params: {id: 1}}, res);

    expect(termekModelMock.getById).toHaveBeenCalledWith(1);
    expect(res.json).toHaveBeenCalledWith(product);
    expect(res.status).toHaveBeenCalledWith(200);
});

test("get all error", async () => {
    termekModelMock.getAll.mockRejectedValue(new Error("Database error"));
    const res = createResponse();

    await termekController.getAll({params: {}},res);

    expect(termekModelMock.getAll).toHaveBeenCalledTimes(1);
    expect(res.json).toHaveBeenCalledWith({ error: 'Internal Server Error' });
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.status).toHaveBeenCalledWith({error: "Hiba történt a termékek lekérése során."});
});
 