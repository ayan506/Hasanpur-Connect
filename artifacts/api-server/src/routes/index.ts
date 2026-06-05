import { Router, type IRouter } from "express";
import healthRouter from "./health";
import categoriesRouter from "./categories";
import businessesRouter from "./businesses";
import productsRouter from "./products";
import reviewsRouter from "./reviews";
import enquiriesRouter from "./enquiries";
import webdevRouter from "./webdev";
import blogRouter from "./blog";
import analyticsRouter from "./analytics";
import settingsRouter from "./settings";
import searchRouter from "./search";
import adminUsersRouter from "./admin_users";
import popupsRouter from "./popups";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/categories", categoriesRouter);
router.use("/businesses", businessesRouter);
router.use("/products", productsRouter);
router.use("/reviews", reviewsRouter);
router.use("/enquiries", enquiriesRouter);
router.use("/webdev-enquiries", webdevRouter);
router.use("/blog", blogRouter);
router.use("/analytics", analyticsRouter);
router.use("/settings", settingsRouter);
router.use("/search", searchRouter);
router.use("/admin/users", adminUsersRouter);
router.use("/popups", popupsRouter);

export default router;
