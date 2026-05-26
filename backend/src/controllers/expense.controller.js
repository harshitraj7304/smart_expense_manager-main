import Expense from "../models/expense.js";
import { parseDate, parsePrice } from "../utils/parseFilters.js";

// let expenses = [
//   {
//     id: 1212,
//     title: "Launch1",
//     description: "This is luanch",
//   },
//   {
//     id: 1341,
//     title: "Launch2",
//     description: "This is luanch",
//   },
// ];

//get expenses
export const getExpenses = async (req, resp) => {
  //userid
  const userId = req.userId;
  if (!userId) {
    return resp.status(403).json({
      message: "invalid request",
    });
  }

  const { minPrice, maxPrice, fromDate, toDate } = req.query;

  let filter = {
    hidden: false,
    userId: userId,
  };

  // const fromDateParsed = parseDate(fromDate);
  // const toDateParsed = parseDate(toDate);

  if (minPrice && maxPrice) {
    const minPriceParsed = parsePrice(minPrice);
    const maxPriceParsed = parsePrice(maxPrice);
    filter.rs = {
      $gte: minPriceParsed,
      $lte: maxPriceParsed,
    };
  }

  if (minPrice && !maxPrice) {
    const minPriceParsed = parsePrice(minPrice);
    filter.rs = {
      $gte: minPriceParsed,
    };
  }

  if (maxPrice && !minPrice) {
    const maxPriceParsed = parsePrice(maxPrice);
    filter.rs = {
      $lte: maxPriceParsed,
    };
  }

  //getting the data from database
  const exps = await Expense.find(filter).sort("-createdAt");
  resp.status(200).json(exps);

  // resp.json(expenses);
};

export const getDeletedExpenses = async (req, resp) => {
  const userId = req.userId;
  const {
    page = 1,
    limit = 10,
    q = "",
    category,
    startDate,
    endDate,
    sortBy = "deletedAt",
    sortDir = "desc",
  } = req.query;

  const filter = {
    hidden: true,
    userId,
  };

  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } },
      { paymentMethod: { $regex: q, $options: "i" } },
    ];
  }

  if (category && category !== "all") {
    filter.paymentMethod = category;
  }

  if (startDate || endDate) {
    filter.deletedAt = {};
    if (startDate) filter.deletedAt.$gte = new Date(startDate);
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      filter.deletedAt.$lte = end;
    }
  }

  const safeSortFields = {
    deletedAt: "deletedAt",
    date: "createdAt",
    category: "paymentMethod",
    description: "description",
    amount: "rs",
  };
  const sortField = safeSortFields[sortBy] || "deletedAt";
  const pageNumber = Math.max(Number(page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(limit) || 10, 1), 50);

  const [items, total] = await Promise.all([
    Expense.find(filter)
      .sort({ [sortField]: sortDir === "asc" ? 1 : -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize),
    Expense.countDocuments(filter),
  ]);

  resp.status(200).json({
    items: items.map((item) => ({
      _id: item._id,
      id: item._id,
      title: item.title,
      description: item.description,
      category: item.paymentMethod,
      paymentMethod: item.paymentMethod,
      amount: item.rs,
      rs: item.rs,
      date: item.createdAt,
      createdAt: item.createdAt,
      deletedAt: item.deletedAt,
    })),
    total,
    page: pageNumber,
    pageSize,
    pages: Math.max(1, Math.ceil(total / pageSize)),
  });
};

//get single expense
export const getExpense = async (req, resp) => {
  //   console.log("params");
  //   console.log(req.params);
  const { expenseId } = req.params;
  //   console.log(expenseId);
  // const ex = expenses.find((item) => item.id == expenseId);
  // resp.json(ex);

  const expense = await Expense.findOne({
    _id: expenseId,
  });

  resp.status(200).json(expense);
};

//create expense
export const createExpense = async (req, resp) => {
  console.log(req.body);
  console.log("exp controller  userid ", req.userId);

  if (!req.userId) {
    return resp.status(403).json({
      message: "Invalid Request",
    });
  }

  const { title, description, rs, hidden, paymentMethod } = req.body;

  const ob = await Expense.create({
    title,
    description,
    paymentMethod,
    rs,
    hidden,
    userId: req.userId,
  });

  //save in database

  // expenses.push({
  //   title,
  //   description,
  //   id,
  // });
  resp.status(201).json(ob);
};

//delete expense
export const deleteExpense = async (req, resp) => {
  const { expenseId } = req.params;

  await Expense.updateOne(
    {
      _id: expenseId,
      userId: req.userId,
    },
    {
      hidden: true,
      deletedAt: new Date(),
    }
  );
  resp.json({
    message: "Expense moved to recycle bin!",
  });
};

export const restoreExpenses = async (req, resp) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids : [];

  await Expense.updateMany(
    {
      _id: { $in: ids },
      userId: req.userId,
    },
    {
      hidden: false,
      deletedAt: null,
    }
  );

  resp.json({
    message: "Expenses restored!",
  });
};

export const hardDeleteExpenses = async (req, resp) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids : [];

  await Expense.deleteMany({
    _id: { $in: ids },
    userId: req.userId,
    hidden: true,
  });

  resp.json({
    message: "Expenses permanently deleted!",
  });
};

//update expense
export const updateExpense = async (req, resp) => {
  const { expId } = req.params;

  const { title, description, rs, hidden, paymentMethod } = req.body;

  // update to database
  await Expense.updateOne(
    {
      _id: expId,
    },
    {
      title,
      description,
      rs,
      hidden,
      paymentMethod,
    }
  );

  const updatedExpense = await Expense.findOne({
    _id: expId,
  });

  // const { title, description } = req.body;

  // expenses = expenses.map((exp) => {
  //   if (exp.id == expId) {
  //     /// update fir return
  //     exp.title = title;
  //     exp.description = description;
  //     return exp;
  //   } else {
  //     return exp;
  //   }
  // });

  // resp.send("Expense updated ");

  resp.status(200).json(updatedExpense);
};

//search by title
export const searchByTitle = async (req, resp) => {
  const { title } = req.query;
  console.log(title);
  // console.log(description);

  const expenses = await Expense.find({
    title: {
      $regex: title,
      $options: "i",
    },
  });

  resp.send(expenses);
};
