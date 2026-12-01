import { afterEach, beforeEach, expect, jest, test } from "@jest/globals";

const termekModelMock = {
    getAll: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
};

jest.unstable_mockModule("../models/termekModel.js", () => ({
    default: termekModelMock,
}));

const { default: TermekController } = await import("./termekController.js");

beforeEach(() => {
    jest.clearAllMocks();
});

afterEach(() => {
    jest.restoreAllMocks();
});

const createMockResponse = () => {
    const res = {
        status: jest.fn(),
        json: jest.fn(),
    };
    res.status.mockReturnValue(res);
    res.json.mockReturnValue(res);
    return res;
};

test("sample test case", async () => {
    const products = [{ id: 1, nev: "keyboard" }];
    termekModelMock.getAll.mockResolvedValue(products);
    const res = createMockResponse();
    const result = await TermekController.getAll({ params: {} }, res);
    expect(result).toBeUndefined();
    expect(res.json).toHaveBeenCalledWith(products);
});

test("get all error", async () => {
    termekModelMock.getAll.mockRejectedValue(new Error("Database error"));
    jest.spyOn(console, "error").mockImplementation(() => {});
    const res = createMockResponse();
    const result = await TermekController.getAll({ params: {} }, res);

    expect(termekModelMock.getAll).toHaveBeenCalledTimes(1);
    expect(termekModelMock.getAll).toHaveBeenCalledWith();
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: "Hiba történt a termékek lekérése során." });
});

test("get by id error", async () => {
    termekModelMock.getById.mockRejectedValue(new Error("Database error"));
    jest.spyOn(console, "error").mockImplementation(() => {});
    const res = createMockResponse();
    const req = { params: { id: 1 } };
    const result = await TermekController.getById(req, res);
    expect(termekModelMock.getById).toHaveBeenCalledTimes(1);
    expect(termekModelMock.getById).toHaveBeenCalledWith(1);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: "Hiba történt a termék lekérése során." });
});
