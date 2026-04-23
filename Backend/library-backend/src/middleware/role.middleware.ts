export const roleMiddleware = (role: string) => {
  return (req: any, res: any, next: any) => {
    console.log('Role middleware called for role:', role);
    console.log('User role from token:', req.user?.role);

    if (!req.user) {
      console.log('No user found on request, this should not happen if auth middleware ran first');
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (req.user.role !== role) {
      console.log(`Access denied: user role '${req.user.role}' does not match required role '${role}'`);
      return res.status(403).json({ message: "Access denied" });
    }

    console.log('Role check passed, proceeding');
    next();
  };
};