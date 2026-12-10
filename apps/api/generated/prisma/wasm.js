
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.TenantScalarFieldEnum = {
  id: 'id',
  name: 'name',
  subdomain: 'subdomain',
  logoUrl: 'logoUrl',
  planId: 'planId',
  status: 'status',
  trialEndsAt: 'trialEndsAt',
  settings: 'settings',
  enabledModules: 'enabledModules',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.BranchScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  name: 'name',
  address: 'address',
  phone: 'phone',
  fbrPosId: 'fbrPosId',
  isActive: 'isActive',
  createdAt: 'createdAt'
};

exports.Prisma.RoleScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  name: 'name',
  permissions: 'permissions',
  isSystem: 'isSystem',
  createdAt: 'createdAt'
};

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  branchId: 'branchId',
  employeeId: 'employeeId',
  email: 'email',
  passwordHash: 'passwordHash',
  name: 'name',
  phone: 'phone',
  roleId: 'roleId',
  branchAccess: 'branchAccess',
  twoFactorSecret: 'twoFactorSecret',
  isTwoFactorEnabled: 'isTwoFactorEnabled',
  isActive: 'isActive',
  lastLoginAt: 'lastLoginAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.RefreshTokenScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  tokenHash: 'tokenHash',
  expiresAt: 'expiresAt',
  revokedAt: 'revokedAt',
  createdAt: 'createdAt'
};

exports.Prisma.AuditLogScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  userId: 'userId',
  action: 'action',
  entityType: 'entityType',
  entityId: 'entityId',
  oldValue: 'oldValue',
  newValue: 'newValue',
  ipAddress: 'ipAddress',
  userAgent: 'userAgent',
  createdAt: 'createdAt'
};

exports.Prisma.CategoryScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  name: 'name',
  parentId: 'parentId'
};

exports.Prisma.ProductScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  categoryId: 'categoryId',
  name: 'name',
  genericName: 'genericName',
  brandName: 'brandName',
  manufacturer: 'manufacturer',
  drugSchedule: 'drugSchedule',
  isControlled: 'isControlled',
  isRxOnly: 'isRxOnly',
  atcCode: 'atcCode',
  drapNumber: 'drapNumber',
  packSize: 'packSize',
  unitOfMeasure: 'unitOfMeasure',
  barcodes: 'barcodes',
  costPrice: 'costPrice',
  salePrice: 'salePrice',
  taxRate: 'taxRate',
  reorderPoint: 'reorderPoint',
  maxStock: 'maxStock',
  imageUrl: 'imageUrl',
  isActive: 'isActive',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.BatchScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  productId: 'productId',
  supplierId: 'supplierId',
  grnId: 'grnId',
  batchNumber: 'batchNumber',
  lotNumber: 'lotNumber',
  mfgDate: 'mfgDate',
  expiryDate: 'expiryDate',
  qtyReceived: 'qtyReceived',
  costPerUnit: 'costPerUnit',
  createdAt: 'createdAt'
};

exports.Prisma.StockLevelScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  productId: 'productId',
  batchId: 'batchId',
  branchId: 'branchId',
  quantity: 'quantity'
};

exports.Prisma.StockMovementScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  productId: 'productId',
  batchId: 'batchId',
  branchId: 'branchId',
  movementType: 'movementType',
  quantity: 'quantity',
  referenceType: 'referenceType',
  referenceId: 'referenceId',
  notes: 'notes',
  performedById: 'performedById',
  createdAt: 'createdAt'
};

exports.Prisma.CustomerScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  name: 'name',
  cnic: 'cnic',
  phone: 'phone',
  email: 'email',
  dateOfBirth: 'dateOfBirth',
  gender: 'gender',
  address: 'address',
  allergies: 'allergies',
  chronicConditions: 'chronicConditions',
  creditLimit: 'creditLimit',
  creditBalance: 'creditBalance',
  loyaltyTier: 'loyaltyTier',
  loyaltyPoints: 'loyaltyPoints',
  walletBalance: 'walletBalance',
  isActive: 'isActive',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.SaleScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  branchId: 'branchId',
  clientId: 'clientId',
  invoiceNumber: 'invoiceNumber',
  fbrInvoiceNumber: 'fbrInvoiceNumber',
  fbrSyncStatus: 'fbrSyncStatus',
  customerId: 'customerId',
  prescriptionId: 'prescriptionId',
  cashierId: 'cashierId',
  saleDate: 'saleDate',
  subtotal: 'subtotal',
  discountAmount: 'discountAmount',
  taxAmount: 'taxAmount',
  total: 'total',
  payments: 'payments',
  status: 'status',
  notes: 'notes',
  createdAt: 'createdAt'
};

exports.Prisma.SaleItemScalarFieldEnum = {
  id: 'id',
  saleId: 'saleId',
  productId: 'productId',
  batchId: 'batchId',
  quantity: 'quantity',
  unitPrice: 'unitPrice',
  discount: 'discount',
  taxAmount: 'taxAmount',
  lineTotal: 'lineTotal'
};

exports.Prisma.CashDrawerScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  branchId: 'branchId',
  openedById: 'openedById',
  closedById: 'closedById',
  openingCash: 'openingCash',
  closingCash: 'closingCash',
  expectedCash: 'expectedCash',
  variance: 'variance',
  openedAt: 'openedAt',
  closedAt: 'closedAt',
  notes: 'notes'
};

exports.Prisma.FbrSyncQueueScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  saleId: 'saleId',
  payload: 'payload',
  status: 'status',
  attempts: 'attempts',
  lastError: 'lastError',
  fbrResponse: 'fbrResponse',
  syncedAt: 'syncedAt',
  createdAt: 'createdAt',
  nextRetryAt: 'nextRetryAt'
};

exports.Prisma.DoctorScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  name: 'name',
  pmdcNumber: 'pmdcNumber',
  specialization: 'specialization',
  clinicName: 'clinicName',
  phone: 'phone',
  isActive: 'isActive'
};

exports.Prisma.PrescriptionScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  customerId: 'customerId',
  doctorId: 'doctorId',
  branchId: 'branchId',
  issueDate: 'issueDate',
  expiryDate: 'expiryDate',
  diagnosis: 'diagnosis',
  scanUrl: 'scanUrl',
  status: 'status',
  notes: 'notes',
  createdById: 'createdById',
  createdAt: 'createdAt'
};

exports.Prisma.PrescriptionItemScalarFieldEnum = {
  id: 'id',
  prescriptionId: 'prescriptionId',
  productId: 'productId',
  qtyPrescribed: 'qtyPrescribed',
  qtyDispensed: 'qtyDispensed',
  instructions: 'instructions',
  isControlled: 'isControlled'
};

exports.Prisma.ControlledSubstanceLogScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  productId: 'productId',
  customerId: 'customerId',
  customerCnic: 'customerCnic',
  doctorId: 'doctorId',
  doctorPmdc: 'doctorPmdc',
  prescriptionId: 'prescriptionId',
  quantity: 'quantity',
  saleId: 'saleId',
  dispensedById: 'dispensedById',
  dispensedAt: 'dispensedAt',
  notes: 'notes'
};

exports.Prisma.DrugInteractionScalarFieldEnum = {
  id: 'id',
  drugAAtc: 'drugAAtc',
  drugBAtc: 'drugBAtc',
  severity: 'severity',
  description: 'description',
  mechanism: 'mechanism',
  management: 'management',
  source: 'source',
  updatedAt: 'updatedAt'
};

exports.Prisma.InteractionOverrideScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  saleId: 'saleId',
  productAId: 'productAId',
  productBId: 'productBId',
  severity: 'severity',
  overriddenById: 'overriddenById',
  reason: 'reason',
  createdAt: 'createdAt'
};

exports.Prisma.SupplierScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  name: 'name',
  ntn: 'ntn',
  contactPerson: 'contactPerson',
  phone: 'phone',
  email: 'email',
  address: 'address',
  paymentTerms: 'paymentTerms',
  leadDays: 'leadDays',
  isActive: 'isActive',
  createdAt: 'createdAt'
};

exports.Prisma.PurchaseOrderScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  branchId: 'branchId',
  supplierId: 'supplierId',
  poNumber: 'poNumber',
  status: 'status',
  expectedDate: 'expectedDate',
  approvedById: 'approvedById',
  notes: 'notes',
  createdById: 'createdById',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.PoItemScalarFieldEnum = {
  id: 'id',
  poId: 'poId',
  productId: 'productId',
  qtyOrdered: 'qtyOrdered',
  qtyReceived: 'qtyReceived',
  unitCost: 'unitCost',
  lineTotal: 'lineTotal'
};

exports.Prisma.GrnScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  poId: 'poId',
  branchId: 'branchId',
  supplierId: 'supplierId',
  supplierInvoiceNumber: 'supplierInvoiceNumber',
  receivedDate: 'receivedDate',
  receivedById: 'receivedById',
  status: 'status',
  notes: 'notes'
};

exports.Prisma.GrnItemScalarFieldEnum = {
  id: 'id',
  grnId: 'grnId',
  productId: 'productId',
  batchId: 'batchId',
  qtyReceived: 'qtyReceived',
  costPerUnit: 'costPerUnit'
};

exports.Prisma.PurchaseReturnScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  branchId: 'branchId',
  supplierId: 'supplierId',
  returnNumber: 'returnNumber',
  status: 'status',
  reason: 'reason',
  refundMethod: 'refundMethod',
  totalAmount: 'totalAmount',
  notes: 'notes',
  returnDate: 'returnDate',
  createdById: 'createdById',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.PurchaseReturnItemScalarFieldEnum = {
  id: 'id',
  purchaseReturnId: 'purchaseReturnId',
  productId: 'productId',
  batchId: 'batchId',
  batchNumber: 'batchNumber',
  quantity: 'quantity',
  unitCost: 'unitCost',
  lineTotal: 'lineTotal',
  reason: 'reason'
};

exports.Prisma.StockTransferScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  transferNumber: 'transferNumber',
  sourceBranchId: 'sourceBranchId',
  targetBranchId: 'targetBranchId',
  status: 'status',
  notes: 'notes',
  createdById: 'createdById',
  dispatchedAt: 'dispatchedAt',
  receivedAt: 'receivedAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.StockTransferItemScalarFieldEnum = {
  id: 'id',
  transferId: 'transferId',
  productId: 'productId',
  batchId: 'batchId',
  quantity: 'quantity'
};

exports.Prisma.AccountScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  code: 'code',
  name: 'name',
  accountType: 'accountType',
  parentId: 'parentId',
  isSystem: 'isSystem',
  isActive: 'isActive'
};

exports.Prisma.JournalEntryScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  entryDate: 'entryDate',
  referenceType: 'referenceType',
  referenceId: 'referenceId',
  description: 'description',
  isPosted: 'isPosted',
  createdById: 'createdById',
  createdAt: 'createdAt'
};

exports.Prisma.JournalLineScalarFieldEnum = {
  id: 'id',
  journalEntryId: 'journalEntryId',
  accountId: 'accountId',
  debit: 'debit',
  credit: 'credit',
  narration: 'narration'
};

exports.Prisma.BankAccountScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  accountId: 'accountId',
  bankName: 'bankName',
  accountTitle: 'accountTitle',
  accountNumber: 'accountNumber',
  iban: 'iban',
  branchCode: 'branchCode',
  openingBalance: 'openingBalance',
  isActive: 'isActive'
};

exports.Prisma.EmployeeScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  branchId: 'branchId',
  name: 'name',
  cnic: 'cnic',
  designation: 'designation',
  department: 'department',
  phone: 'phone',
  email: 'email',
  dateOfJoining: 'dateOfJoining',
  dateOfLeaving: 'dateOfLeaving',
  basicSalary: 'basicSalary',
  salaryComponents: 'salaryComponents',
  bankName: 'bankName',
  bankAccount: 'bankAccount',
  eobi: 'eobi',
  sessi: 'sessi',
  isActive: 'isActive',
  createdAt: 'createdAt'
};

exports.Prisma.AttendanceRecordScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  employeeId: 'employeeId',
  branchId: 'branchId',
  date: 'date',
  checkIn: 'checkIn',
  checkOut: 'checkOut',
  source: 'source',
  overtimeMinutes: 'overtimeMinutes',
  isAbsent: 'isAbsent',
  isLeave: 'isLeave',
  notes: 'notes'
};

exports.Prisma.LeaveBalanceScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  employeeId: 'employeeId',
  leaveType: 'leaveType',
  year: 'year',
  entitled: 'entitled',
  taken: 'taken',
  pending: 'pending',
  remaining: 'remaining'
};

exports.Prisma.LeaveApplicationScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  employeeId: 'employeeId',
  leaveType: 'leaveType',
  fromDate: 'fromDate',
  toDate: 'toDate',
  days: 'days',
  reason: 'reason',
  status: 'status',
  approvedById: 'approvedById',
  approvedAt: 'approvedAt',
  createdAt: 'createdAt'
};

exports.Prisma.PayrollRunScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  month: 'month',
  year: 'year',
  status: 'status',
  processedById: 'processedById',
  approvedById: 'approvedById',
  paidAt: 'paidAt',
  createdAt: 'createdAt'
};

exports.Prisma.PayrollItemScalarFieldEnum = {
  id: 'id',
  payrollRunId: 'payrollRunId',
  employeeId: 'employeeId',
  workingDays: 'workingDays',
  presentDays: 'presentDays',
  overtimeHours: 'overtimeHours',
  grossPay: 'grossPay',
  deductions: 'deductions',
  allowances: 'allowances',
  netPay: 'netPay',
  bankTransferRef: 'bankTransferRef',
  isPaid: 'isPaid'
};

exports.Prisma.NotificationTemplateScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  key: 'key',
  channel: 'channel',
  subject: 'subject',
  body: 'body',
  isActive: 'isActive',
  createdAt: 'createdAt'
};

exports.Prisma.NotificationLogScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  recipientType: 'recipientType',
  recipientId: 'recipientId',
  channel: 'channel',
  templateKey: 'templateKey',
  payload: 'payload',
  status: 'status',
  errorMessage: 'errorMessage',
  externalId: 'externalId',
  sentAt: 'sentAt',
  deliveredAt: 'deliveredAt',
  createdAt: 'createdAt'
};

exports.Prisma.LoyaltyProgramScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  pointsPerRupee: 'pointsPerRupee',
  rupeePerPoint: 'rupeePerPoint',
  pointsExpireDays: 'pointsExpireDays',
  tierThresholds: 'tierThresholds',
  isActive: 'isActive'
};

exports.Prisma.LoyaltyTransactionScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  customerId: 'customerId',
  saleId: 'saleId',
  type: 'type',
  points: 'points',
  balanceAfter: 'balanceAfter',
  notes: 'notes',
  createdAt: 'createdAt'
};

exports.Prisma.DeliveryRiderScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  employeeId: 'employeeId',
  name: 'name',
  phone: 'phone',
  vehicleType: 'vehicleType',
  isActive: 'isActive'
};

exports.Prisma.DeliveryOrderScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  saleId: 'saleId',
  customerId: 'customerId',
  riderId: 'riderId',
  address: 'address',
  status: 'status',
  deliveryCharge: 'deliveryCharge',
  dispatchedAt: 'dispatchedAt',
  deliveredAt: 'deliveredAt',
  podUrl: 'podUrl',
  notes: 'notes',
  createdAt: 'createdAt'
};

exports.Prisma.PendingDrugScalarFieldEnum = {
  id: 'id',
  source: 'source',
  externalId: 'externalId',
  name: 'name',
  genericName: 'genericName',
  brandName: 'brandName',
  manufacturer: 'manufacturer',
  drugSchedule: 'drugSchedule',
  isControlled: 'isControlled',
  isRxOnly: 'isRxOnly',
  atcCode: 'atcCode',
  dosageForm: 'dosageForm',
  route: 'route',
  activeIngredients: 'activeIngredients',
  pharmClass: 'pharmClass',
  status: 'status',
  notes: 'notes',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.DrugSyncLogScalarFieldEnum = {
  id: 'id',
  startedAt: 'startedAt',
  completedAt: 'completedAt',
  source: 'source',
  status: 'status',
  newFound: 'newFound',
  updated: 'updated',
  errors: 'errors'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.JsonNullValueInput = {
  JsonNull: Prisma.JsonNull
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
  Tenant: 'Tenant',
  Branch: 'Branch',
  Role: 'Role',
  User: 'User',
  RefreshToken: 'RefreshToken',
  AuditLog: 'AuditLog',
  Category: 'Category',
  Product: 'Product',
  Batch: 'Batch',
  StockLevel: 'StockLevel',
  StockMovement: 'StockMovement',
  Customer: 'Customer',
  Sale: 'Sale',
  SaleItem: 'SaleItem',
  CashDrawer: 'CashDrawer',
  FbrSyncQueue: 'FbrSyncQueue',
  Doctor: 'Doctor',
  Prescription: 'Prescription',
  PrescriptionItem: 'PrescriptionItem',
  ControlledSubstanceLog: 'ControlledSubstanceLog',
  DrugInteraction: 'DrugInteraction',
  InteractionOverride: 'InteractionOverride',
  Supplier: 'Supplier',
  PurchaseOrder: 'PurchaseOrder',
  PoItem: 'PoItem',
  Grn: 'Grn',
  GrnItem: 'GrnItem',
  PurchaseReturn: 'PurchaseReturn',
  PurchaseReturnItem: 'PurchaseReturnItem',
  StockTransfer: 'StockTransfer',
  StockTransferItem: 'StockTransferItem',
  Account: 'Account',
  JournalEntry: 'JournalEntry',
  JournalLine: 'JournalLine',
  BankAccount: 'BankAccount',
  Employee: 'Employee',
  AttendanceRecord: 'AttendanceRecord',
  LeaveBalance: 'LeaveBalance',
  LeaveApplication: 'LeaveApplication',
  PayrollRun: 'PayrollRun',
  PayrollItem: 'PayrollItem',
  NotificationTemplate: 'NotificationTemplate',
  NotificationLog: 'NotificationLog',
  LoyaltyProgram: 'LoyaltyProgram',
  LoyaltyTransaction: 'LoyaltyTransaction',
  DeliveryRider: 'DeliveryRider',
  DeliveryOrder: 'DeliveryOrder',
  PendingDrug: 'PendingDrug',
  DrugSyncLog: 'DrugSyncLog'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
