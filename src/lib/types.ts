/**
 * Sikka SDK Types
 *
 * Types for interacting with the Sikka API (https://api.sikkasoft.com)
 */

/**
 * Grant type for authentication
 */
export type SikkaGrantType = 'refresh_key' | 'request_key';

/**
 * Request body for obtaining a request key
 */
export type SikkaRequestKeyRequest = {
  app_id: string;
  app_key: string;
  grant_type: SikkaGrantType;
  office_id?: string;
  refresh_key?: string;
  secret_key?: string;
};

/**
 * Response from the request_key endpoint
 */
export type SikkaRequestKeyResponse = {
  domain: string;
  end_time: string;
  expires_in: string;
  href: string;
  issued_to: string;
  refresh_key: string;
  request_count: string;
  request_key: string;
  scope: string;
  start_time: string;
  status: string;
};

/**
 * Sikka API error response
 */
export type SikkaApiError = {
  error?: string;
  error_description?: string;
  message?: string;
};

/**
 * App-level credentials (from env vars)
 */
export type SikkaAppCredentials = {
  appId: string;
  appKey: string;
};

/**
 * Credentials required to initialize the Sikka client for a specific office
 */
export type SikkaClientCredentials = {
  appId: string;
  appKey: string;
  officeId: string;
  secretKey: string;
};

/**
 * Configuration for the Sikka client
 */
export type SikkaClientConfig = {
  baseUrl?: string;
  credentials: SikkaClientCredentials;
};

// -----------------------------------------------------------------------------
// Paginated Response Types

/**
 * Generic paginated response from Sikka API
 */
export type SikkaPaginatedResponse<T> = {
  execution_time: string;
  items: T[];
  limit: string;
  offset: string;
  pagination: {
    current: string;
    first: string;
    last: string;
    next: string;
    previous: string;
  };
  total_count: string;
};

// -----------------------------------------------------------------------------
// Patient Types

/**
 * Sikka patient record
 */
export type SikkaPatient = {
  address_line1: string;
  address_line2: string;
  appointment_href: string;
  birthdate: string;
  cell: string;
  city: string;
  created_date: string;
  email: string;
  fee_no: string;
  first_visit: string;
  firstname: string;
  guarantor_first_name: string;
  guarantor_href: string;
  guarantor_id: string;
  guarantor_last_name: string;
  href: string;
  last_visit: string;
  lastname: string;
  middlename: string;
  other_referral: string;
  patient_id: string;
  patient_referral: string;
  practice_href: string;
  practice_id: string;
  preferred_communication_method: string;
  preferred_contact: string;
  preferred_name: string;
  primary_insurance_company_href: string;
  primary_insurance_company_id: string;
  primary_medical_insurance: string;
  primary_medical_insurance_id: string;
  primary_medical_relationship: string;
  primary_medical_subscriber_id: string;
  primary_relationship: string;
  provider_href: string;
  provider_id: string;
  referred_out: string;
  salutation: string;
  state: string;
  status: string;
  subscriber_id: string;
  zipcode: string;
};

/**
 * Parameters for listing patients
 */
export type SikkaPatientListParams = {
  birthdate?: string;
  firstname?: string;
  lastname?: string;
  limit?: number;
  offset?: number;
  patient_id?: string;
};

/**
 * Response from the patients endpoint
 */
export type SikkaPatientListResponse = SikkaPaginatedResponse<SikkaPatient>;

// -----------------------------------------------------------------------------
// Claim Types

/**
 * Sikka claim record
 */
export type SikkaClaim = {
  bank_no: string;
  carrier_id: string;
  cheque_no: string;
  claim_channel: string;
  claim_description_href: string;
  claim_description_id: string;
  claim_payment_date: string;
  claim_sent_date: string;
  claim_sr_no: string;
  claim_status: string;
  creation_date: string;
  estimated_amount: string;
  guarantor_href: string;
  guarantor_id: string;
  href: string;
  insurance_company_href: string;
  insurance_company_id: string;
  insurance_company_name: string;
  note: string;
  on_hold_date: string;
  others: string;
  patient_href: string;
  patient_id: string;
  pay_to_provider: string;
  payer_id: string;
  payment_amount: string;
  practice_href: string;
  practice_id: string;
  preventive: string;
  primary_claim_id: string;
  primary_or_secondary: string;
  provider_href: string;
  provider_id: string;
  rendering_provider: string;
  resent_date: string;
  return_date: string;
  sent_claim_status: string;
  standard: string;
  total_billed_amount: string;
  total_paid_amount: string;
  tp: string;
  tracer: string;
};

/**
 * Parameters for listing claims
 */
export type SikkaClaimListParams = {
  claim_id?: string;
  end_date?: string;
  limit?: number;
  offset?: number;
  patient_id?: string;
  start_date?: string;
  status?: string;
};

/**
 * Response from the claims endpoint
 */
export type SikkaClaimListResponse = SikkaPaginatedResponse<SikkaClaim>;

/**
 * Request body for updating a claim's status and/or note.
 * Must contain at least one of `status` or `note`.
 */
export type SikkaClaimUpdateRequest = {
  /**
   * The generic ID of the claim to update.
   * Used as a URL path parameter: PATCH /v4/claims/{claim_sr_no}
   */
  claim_sr_no: string;

  /**
   * The unique identifier for the practice.
   * Retrieve this using the Practices API.
   */
  practice_id: string;

  /**
   * Claim status. Only values accepted by the practice management software are valid.
   * Get valid statuses from the practice_variables API where service_name='Claim Status'.
   */
  status?: string;

  /**
   * Claim note. At least one of `status` or `note` must be provided.
   */
  note?: string;

  /**
   * Internal note for the claim.
   */
  internal_note?: string;

  /**
   * Date the claim was sent (format: yyyy-mm-dd).
   */
  date_sent?: string;

  /**
   * User who performed the update. Defaults to 'Sikkauser' if not provided.
   */
  user?: string;

  /**
   * Date the claim was resent (format: yyyy-mm-dd).
   */
  date_resent?: string;

  /**
   * Custom tracking status for OpenDental PMS only.
   * Check PMS settings via pms_general_settings API with
   * setting_name=ClaimTrackingStatusExcludesNone to determine if mandatory.
   * Get values from writeback_details API with category=CustomTrackStatusType
   * and writeback_type=claim_status.
   */
  custom_track_status?: string;

  /**
   * SPU check flag.
   */
  check_spu?: string;
};

/**
 * Raw API response from updating a claim.
 */
export type SikkaClaimUpdateResponse = {
  error_code: string;
  http_code: string;
  http_code_desc: string;
  long_message: string;
  more_information: string;
  short_message: string;
};

/**
 * Enriched result from claims.update() that includes
 * the parsed writeback tracking ID extracted from long_message.
 */
export type SikkaClaimUpdateResult = SikkaClaimUpdateResponse & {
  writeback_id: string | null;
};

// -----------------------------------------------------------------------------
// Transaction Types

/**
 * Transaction type in Sikka (Procedure = service line item, Payment = payment)
 */
export type SikkaTransactionType = 'Payment' | 'Procedure';

/**
 * Sikka transaction record (represents both procedures and payments)
 */
export type SikkaTransaction = {
  amount: string;
  claim_href: string;
  claim_sr_no: string;
  created_by: string;
  cust_id: string;
  estimated_insurance_payment: string;
  guarantor_href: string;
  guarantor_id: string;
  href: string;
  insurance_payment: string;
  last_updated_by: string;
  note: string;
  patient_href: string;
  patient_id: string;
  payment_type: string;
  practice_href: string;
  practice_id: string;
  primary_insurance_estimate: string;
  procedure_code: string;
  procedure_description: string;
  provider_href: string;
  provider_id: string;
  quantity: string;
  rowhash: string;
  surface: string;
  tooth_from: string;
  tooth_to: string;
  transaction_date: string;
  transaction_entry_date: string;
  transaction_sr_no: string;
  transaction_type: SikkaTransactionType;
};

/**
 * Parameters for listing transactions
 */
export type SikkaTransactionListParams = {
  claim_sr_no?: string;
  limit?: number;
  offset?: number;
  patient_id?: string;
  transaction_type?: SikkaTransactionType;
};

/**
 * Response from the transactions endpoint
 */
export type SikkaTransactionListResponse =
  SikkaPaginatedResponse<SikkaTransaction>;

// -----------------------------------------------------------------------------
// Claim Payment Types

/**
 * Request body for POST /v4/claim_payment.
 *
 * A field is optional when the official docs mark it unsupported or optional
 * on any PMS. True/false flags are the strings the published example sends.
 * Pipe-delimited values apply when a payment or adjustment is per procedure.
 *
 * @see https://documenter.getpostman.com/view/1842814/TzCHCWFT#b36ebaae-bc33-41a8-9657-be4c28fd9819
 */
export type SikkaClaimPaymentRequest = {
  /**
   * Generic ID of the claim. Must already exist.
   */
  claim_sr_no: string;

  /**
   * Practice identifier from the Practices API.
   */
  practice_id: string;

  /**
   * Patient id. Must be the patient on claim_sr_no. The parameter note
   * lists Sensei Cloud only, where it is required. The DSN overview also
   * lists it as required.
   */
  patient_id?: string;

  /**
   * Payment amount. The parameter text says format xx.x; other amounts on
   * this request say xx.xx, and DSN allows at most two decimal places.
   * Pipe-separated when is_payment_by_procedure_code is true.
   * Tracker allows 0 if another value in the set is positive. Dentrix G6,
   * Eaglesoft, and Sensei Cloud allow a non-negative value including 0.
   * Open Dental allows positive, zero, and negative. WinOMS values must be
   * non-zero unless the payment is a denial. DSN may leave this blank only
   * for a write-off-only or debit-adjustment-only command.
   */
  payment_amount?: string;

  /**
   * Whether the payment is allocated by procedure code ('true' or 'false').
   * Tracker and WinOMS must send 'true'. Optional for Eaglesoft, Sensei
   * Cloud (default false), and DSN (default is a lump-sum payment).
   */
  is_payment_by_procedure_code?: 'false' | 'true';

  /**
   * Transaction id(s) for the payment. Pipe-separated for multiple
   * procedures. Required when is_payment_by_procedure_code is true, and
   * required for WinOMS.
   */
  transaction_sr_no?: string;

  /**
   * Payment date, yyyy-MM-dd. Optional for Sensei Cloud (defaults to today;
   * no future date), Eaglesoft, and DSN (defaults to the practice local
   * date; no future date). Required for WinOMS, and a future date is not
   * allowed there either.
   */
  claim_payment_date?: string;

  /**
   * Insurance payment type. Use the description value from payment_types
   * with is_insurance_type=true. Not supported for Eaglesoft. DSN accepts
   * this or a payment type id. WinOMS requires it to match payment_type_id
   * on the same active insurance payment type.
   */
  payment_mode?: string;

  /**
   * Insurance payment type code from payment_types (is_insurance_type=true,
   * code field). Sensei Cloud, WinOMS, and DSN. Required for WinOMS, where
   * it must match payment_mode on the same active payment type (not an
   * adjustment type). DSN resolves payment_mode first and uses this only
   * when payment_mode does not resolve.
   */
  payment_type_id?: string;

  /**
   * Payment method for the insurance payment. WinOMS. Required unless
   * is_denial is 'true'. Allowed values are Cash, Credit card, Check,
   * Electronic deposit, and Money order, checked against writeback_details
   * (category=Method, writeback_type=claim_payment).
   */
  method?:
    | 'Cash'
    | 'Check'
    | 'Credit card'
    | 'Electronic deposit'
    | 'Money order';

  /**
   * Credit card type from writeback_details (category=Credit Card,
   * writeback_type=claim_payment). WinOMS. Required when method is
   * 'Credit card', unless that section is a denial. Not updated for any
   * other method.
   */
  credit_card?: string;

  /**
   * Per-procedure action, pipe-separated and aligned with
   * transaction_sr_no. WinOMS. Each non-blank value is checked against
   * writeback_details (category=Action, writeback_type=claim_payment).
   * A blank position and the literal 'No Action' both mean no action.
   * 'Bill Next Policy' is accepted only when that procedure is already
   * eligible to bill the next policy. Omitted means 'No Action' for every
   * procedure.
   */
  action?: string;

  /**
   * Billing category from writeback_details (category=Billing Category,
   * writeback_type=claim_payment). Required for WinOMS.
   */
  billing_category?: string;

  /**
   * Whether the insurance payment is a denial ('true' or 'false'). WinOMS.
   * Defaults to 'false'; a blank value is treated as false. When 'true',
   * payment_amount, method, cheque_no, bank_no, and credit_card stop being
   * mandatory, and 0.00 is posted per procedure. The write-off and
   * adjustment sections use their own denial flags.
   */
  is_denial?: 'false' | 'true';

  /**
   * Payment note. Must not contain <, >, &, or comma. Maximum length:
   * Eaglesoft 50, Sensei Cloud 500, DSN 70, WinOMS 80.
   */
  note?: string;

  /**
   * Deductible amount, format xx.xx. Pass 0 when there is no amount.
   * Dentrix Enterprise and Dentrix G6 use pipe-separated integers
   * standard|preventive|others (0|0|0 when empty). Optional for DSN.
   * Not supported for Tracker, Eaglesoft, Sensei Cloud, or WinOMS.
   */
  deductible?: string;

  /**
   * Write-off amount, format xx.xx. Pass 0 when there is no amount.
   * Dentrix G6 onwards uses pipe-separated values. Optional for Sensei
   * Cloud (must be greater than 0 when supplied; requires adjustment_type)
   * and DSN. Required for WinOMS when a write-off section is posted,
   * unless that section is a denial. Not supported for Tracker or Eaglesoft.
   */
  write_off?: string;

  /**
   * Pipe-separated transaction ids for a per-procedure write-off. Each must
   * be a charge on claim_sr_no. Sensei Cloud: required when write_off has
   * multiple values, and the counts must match. WinOMS: required when
   * is_write_off_writeback is 'true'.
   */
  write_off_transaction_sr_no?: string;

  /**
   * Whether the write-off section is posted ('true' or 'false'). WinOMS.
   * Must be supplied there; there is no default. When 'true', write_off_date,
   * write_off_payment_mode, write_off_payment_type_id,
   * write_off_transaction_sr_no, and write_off are required.
   */
  is_write_off_writeback?: 'false' | 'true';

  /**
   * Whether the write-off is a denial ('true' or 'false'). WinOMS. Defaults
   * to 'false'. Only meaningful when is_write_off_writeback is 'true'. When
   * 'true', write_off, write_off_method, write_off_cheque_no,
   * write_off_bank_no, and write_off_credit_card stop being mandatory.
   */
  is_write_off_denial?: 'false' | 'true';

  /**
   * Write-off date, yyyy-MM-dd. WinOMS. A future date is not allowed.
   * Required when is_write_off_writeback is 'true'.
   */
  write_off_date?: string;

  /**
   * Write-off payment-type description from payment_types
   * (is_insurance_type=true). WinOMS. Required when is_write_off_writeback
   * is 'true'. Must match write_off_payment_type_id on the same active
   * insurance payment type, and that type must be an adjustment type.
   */
  write_off_payment_mode?: string;

  /**
   * Write-off payment-type code from payment_types (is_insurance_type=true,
   * code field). WinOMS. Required when is_write_off_writeback is 'true'.
   * Must match write_off_payment_mode.
   */
  write_off_payment_type_id?: string;

  /**
   * Cheque number for the write-off. Maximum 15 characters. WinOMS. The
   * parameter note applies it when write_off_method is Check, Electronic
   * deposit, or Money order.
   */
  write_off_cheque_no?: string;

  /**
   * Bank number for the write-off. Maximum 15 characters. WinOMS. The
   * parameter note applies it when write_off_method is Check, Electronic
   * deposit, or Money order.
   */
  write_off_bank_no?: string;

  /**
   * Note for the write-off. Maximum 80 characters. WinOMS.
   */
  write_off_note?: string;

  /**
   * Payment method for the write-off. WinOMS. Applies when the write-off
   * payment type is a refundable debit adjustment. Not applicable for a
   * credit adjustment type or a non-refund debit adjustment type. The
   * method matrix limits that refundable case to Credit card or Check; the
   * cheque and bank notes also name Electronic deposit and Money order.
   */
  write_off_method?: string;

  /**
   * Credit card type for the write-off. WinOMS. Required when
   * write_off_method is 'Credit card', unless is_write_off_denial is 'true'.
   */
  write_off_credit_card?: string;

  /**
   * Per-procedure action for the write-off, pipe-separated and aligned with
   * write_off_transaction_sr_no. WinOMS. Same rules and value list as action.
   */
  write_off_action?: string;

  /**
   * Credit adjustment type: the description value from payment_types with
   * is_adjustment_type=true. Supported for Dentrix Enterprise, Dentrix G6,
   * Sensei Cloud, and DSN. Dentrix G6 pipe count must match write_off.
   * Required in Dentrix Enterprise when the write-off value is negative,
   * and in Sensei Cloud when an adjustment amount is greater than 0.
   * Not supported for Tracker, Eaglesoft, or WinOMS.
   */
  adjustment_type?: string;

  /**
   * Provider id for the credit adjustment. Dentrix G6 onwards only; pipe
   * count must match write_off. Not supported for Eaglesoft, Sensei Cloud,
   * or WinOMS.
   */
  credit_adjustment_provider?: string;

  /**
   * What the payment affects in the Eaglesoft ledger. Allowed values are
   * Production, Collection, and Adjustment. Eaglesoft only; omitted values
   * default to Adjustment.
   */
  impacts?: 'Adjustment' | 'Collection' | 'Production';

  /**
   * Whether this is the final payment on the claim ('true' or 'false').
   * Default is true. Must be true when payment_amount is 0 and for any
   * credit adjustment writeback. Eaglesoft, and DSN (only an explicit
   * 'false' counts as false; a zero payment is refused when this is false
   * and there is no non-zero write-off and no active debit adjustment).
   */
  is_final_payment?: 'false' | 'true';

  /**
   * Whether the writeback includes a credit adjustment ('true' or 'false').
   * When 'true', the credit adjustment fields are required. Eaglesoft and
   * WinOMS.
   */
  is_credit_adjustment_writeback?: 'false' | 'true';

  /**
   * Whether the credit adjustment is per procedure ('true') or a bulk claim
   * adjustment ('false'). Mandatory when is_credit_adjustment_writeback is
   * true. WinOMS must send 'true'. Eaglesoft and WinOMS.
   */
  is_credit_adjustment_by_procedure?: 'false' | 'true';

  /**
   * Credit adjustment amount, format xx.xx. Pipe-separated and aligned with
   * credit_adjustment_transaction_sr_no when applied per procedure.
   * Mandatory when is_credit_adjustment_writeback is true. Eaglesoft, Sensei
   * Cloud (optional there; must be greater than 0 when supplied), and WinOMS.
   */
  credit_adjustment_amount?: string;

  /**
   * Pipe-separated procedure ids the credit adjustment applies to. Required
   * when is_credit_adjustment_by_procedure is true. Eaglesoft, Sensei Cloud,
   * and WinOMS.
   */
  credit_adjustment_transaction_sr_no?: string;

  /**
   * Adjustment type for the credit adjustment. Eaglesoft: required when
   * is_credit_adjustment_writeback is true, and it must exist in
   * payment_types with is_adjustment_type=true. WinOMS: the description of
   * an active insurance credit-adjustment payment type, required when the
   * credit adjustment section is posted. Eaglesoft and WinOMS.
   */
  credit_adjustment_type?: string;

  /**
   * Free-text note for the credit adjustment. Eaglesoft maximum 42
   * characters. WinOMS maximum 80 characters.
   */
  credit_adjustment_note?: string;

  /**
   * Whether the credit adjustment is a denial ('true' or 'false'). WinOMS.
   * Defaults to 'false'. Only meaningful when is_credit_adjustment_writeback
   * is 'true'.
   */
  is_credit_adjustment_denial?: 'false' | 'true';

  /**
   * Credit adjustment date, yyyy-MM-dd. WinOMS. A future date is not allowed.
   * Required when is_credit_adjustment_writeback is 'true'.
   */
  credit_adjustment_date?: string;

  /**
   * Credit-adjustment payment-type code from payment_types
   * (is_insurance_type=true, code field). WinOMS. Required when
   * is_credit_adjustment_writeback is 'true'. Must match
   * credit_adjustment_type on the same active insurance payment type, and
   * that type must be a credit adjustment type.
   */
  credit_adjustment_payment_type_id?: string;

  /**
   * Per-procedure action for the credit adjustment, pipe-separated and
   * aligned with credit_adjustment_transaction_sr_no. WinOMS. Same rules
   * and value list as action.
   */
  credit_adjustment_action?: string;

  /**
   * Active pms_users user_id the writeback is attributed to. Optional for
   * Eaglesoft, required for WinOMS. DSN passes the value through.
   */
  user?: string;

  /**
   * Whether to post a debit adjustment ('true' or 'false'). Not supported
   * for Tracker or Sensei Cloud. Eaglesoft rejects 'true'. Required for
   * WinOMS (true or false, no default); when true, the debit adjustment
   * parameters below become required. DSN: when true, only
   * debit_adjustment_amount is required, and the sum of its absolute
   * values must be non-zero.
   */
  is_debit_adjustment_writeback?: 'false' | 'true';

  /**
   * Debit adjustment amount, format xx.xx. Required when posting a debit
   * adjustment. Must be positive; Dentrix G6 onwards also allows 0. Sensei
   * Cloud allows a single value greater than 0. DSN accepts a negative
   * value and posts the absolute amount. WinOMS: required when
   * is_debit_adjustment_writeback is 'true', unless
   * is_debit_adjustment_denial is also 'true'. Pipe-separated, one value
   * per debit_adjustment_transaction_sr_no, each non-zero.
   */
  debit_adjustment_amount?: string;

  /**
   * Debit adjustment date, yyyy-MM-dd. Required for Open Dental and WinOMS
   * when posting a debit adjustment. No future date for DSN or WinOMS.
   * Not supported for Sensei Cloud.
   */
  debit_adjustment_date?: string;

  /**
   * Debit adjustment type id from payment_types with
   * is_debit_adjustment_type=true. Required for Open Dental when posting a
   * debit adjustment. WinOMS: required when is_debit_adjustment_writeback
   * is 'true', and it must resolve with debit_adjustment_payment_type_id
   * to the same active insurance payment type, which must be a debit
   * adjustment type. DSN carries a single value (repeating the same value
   * is accepted and collapsed; different values are rejected) and it must
   * be an active debit adjustment type. Not supported for Sensei Cloud.
   */
  debit_adjustment_type?: string;

  /**
   * Debit adjustment note. Must not contain <, >, &, or comma. DSN maximum
   * 70 characters; WinOMS maximum 80. Not supported for Sensei Cloud.
   */
  debit_adjustment_note?: string;

  /**
   * Whether the debit adjustment is per procedure ('true' or 'false').
   * Open Dental and DSN: when true, amount, transaction id, provider, and
   * type must share a pipe count. WinOMS must send 'true' when the debit
   * adjustment section is posted.
   */
  is_debit_adjustment_by_procedure?: 'false' | 'true';

  /**
   * Transaction id(s) for the debit adjustment. Required when
   * is_debit_adjustment_by_procedure is true. Open Dental, DSN, and WinOMS.
   */
  debit_adjustment_transaction_sr_no?: string;

  /**
   * Provider id for the debit adjustment. Required for Open Dental when
   * posting a debit adjustment. Supported for Open Dental and Dentrix G6
   * onwards; for Dentrix G6 onwards the pipe count must match
   * debit_adjustment_amount. DSN carries a single value: one adjustment
   * transaction has one provider, and only the amount is split across
   * procedures. Repeating the same value is accepted and collapsed;
   * different values are rejected.
   */
  debit_adjustment_provider?: string;

  /**
   * Whether the debit adjustment is a denial ('true' or 'false'). WinOMS.
   * Defaults to 'false'. Only meaningful when is_debit_adjustment_writeback
   * is 'true'.
   */
  is_debit_adjustment_denial?: 'false' | 'true';

  /**
   * Debit-adjustment payment-type code from payment_types
   * (is_insurance_type=true, code field). WinOMS. Required when
   * is_debit_adjustment_writeback is 'true'. Must match
   * debit_adjustment_type on the same active insurance payment type, and
   * that type must be a debit adjustment type.
   */
  debit_adjustment_payment_type_id?: string;

  /**
   * Cheque number for the debit adjustment. Maximum 15 characters. WinOMS.
   * Applied only when debit_adjustment_method is 'Check'. Not updated for
   * Credit card.
   */
  debit_adjustment_cheque_no?: string;

  /**
   * Bank number for the debit adjustment. Maximum 15 characters. WinOMS.
   * Applied only when debit_adjustment_method is 'Check'. Not updated for
   * Credit card.
   */
  debit_adjustment_bank_no?: string;

  /**
   * Payment method for the debit adjustment. WinOMS. Required when the
   * debit adjustment type is refundable, unless is_debit_adjustment_denial
   * is 'true'. Only 'Credit card' or 'Check' is accepted. Not applicable
   * when the type is not refundable.
   */
  debit_adjustment_method?: 'Check' | 'Credit card';

  /**
   * Credit card type for the debit adjustment. WinOMS. Required when
   * debit_adjustment_method is 'Credit card', unless
   * is_debit_adjustment_denial is 'true'.
   */
  debit_adjustment_credit_card?: string;

  /**
   * Per-procedure action for the debit adjustment, pipe-separated and
   * aligned with debit_adjustment_transaction_sr_no. WinOMS. Same rules
   * and value list as action.
   */
  debit_adjustment_action?: string;

  /**
   * Cheque number. Mandatory for Tracker when the payment mode is Cheque.
   * Maximum length: Eaglesoft 24, Sensei Cloud 50, WinOMS 15 (WinOMS checks
   * length only for Check, Electronic deposit, or Money order).
   */
  cheque_no?: string;

  /**
   * Bank number. Not supported for Eaglesoft or Sensei Cloud. WinOMS maximum
   * 15 characters, and only when the method is Check, Electronic deposit, or
   * Money order. DSN passes the value through.
   */
  bank_no?: string;

  /**
   * Bank name from writeback_details (category=bank name,
   * writeback_type=claim_payment). Mandatory for Tracker. Not supported for
   * Eaglesoft, Sensei Cloud, or WinOMS.
   */
  bank_name?: string;

  /**
   * Direct deposit reference. Mandatory for Tracker when the payment mode is
   * Direct Deposit. Not supported for Eaglesoft, Sensei Cloud, or WinOMS.
   */
  direct_deposit_number?: string;

  /**
   * Guarantor (account holder) id from the patients API. DSN. Passed
   * through; an unusable value is reported by writeback_status, not in the
   * claim_payment response.
   */
  guarantor_id?: string;

  /**
   * Provider the payment is credited to (DSN doctor id). DSN only. An
   * unknown provider fails at writeback, not in the API response.
   */
  pay_to_provider?: string;

  /**
   * Provider id from the providers API. Tracker, Dentrix, Eaglesoft, and
   * Sensei Cloud. Required for Sensei Cloud, and the provider must be active.
   */
  provider_id?: string;
};

/**
 * Raw API response from posting a claim payment.
 * The Sikka API returns a 201 with writeback tracking fields rather than
 * the final PMS result, since the actual writeback is asynchronous.
 */
export type SikkaClaimPaymentResponse = {
  error_code: string;
  http_code: string;
  http_code_desc: string;
  long_message: string;
  more_information: string;
  short_message: string;
};

/**
 * Enriched result from claimPayment.post() that includes
 * the parsed writeback tracking ID extracted from long_message.
 */
export type SikkaClaimPaymentResult = SikkaClaimPaymentResponse & {
  writeback_id: string | null;
};

// -----------------------------------------------------------------------------
// Writeback Status Types

/**
 * A single writeback status record returned by the writeback_status endpoint.
 * Represents the state of an asynchronous PMS writeback operation.
 */
export type SikkaWritebackStatusItem = {
  completed_time: string;
  current_status: string;
  has_error: string;
  id: string;
  is_completed: string;
  request_time: string;
  result: string;
  status: string;
};

/**
 * Response from GET /v4/writeback_status
 */
export type SikkaWritebackStatusResponse = {
  items: SikkaWritebackStatusItem[];
};

// -----------------------------------------------------------------------------
// Payment Type Types

/**
 * Sikka payment type record
 */
export type SikkaPaymentType = {
  code: string;
  description: string;
  href: string;
  practice_href: string;
  practice_id: string;
};

/**
 * Parameters for listing payment types
 */
export type SikkaPaymentTypeListParams = {
  /**
   * Filter by payment type code in practice management system
   */
  code?: string;
  /**
   * Customer ID of office
   */
  customer_id?: string;
  /**
   * If true, returns Credit Adjustment Types only
   */
  is_adjustment_type?: boolean;
  /**
   * If true, returns Payment Types which require credit card details
   * for POST transaction (Planet DDS PMS only)
   */
  are_credit_card_details_required?: boolean;
  /**
   * If true, returns Debit Adjustment Types only
   */
  is_debit_adjustment_type?: boolean;
  /**
   * If true, returns Insurance Payment Types only
   */
  is_insurance_type?: boolean;
  /**
   * Results per page
   */
  limit?: number;
  /**
   * Pagination offset
   */
  offset?: number;
  /**
   * Practice ID of office
   */
  practice_id?: string;
};

/**
 * Response from the payment_types endpoint
 */
export type SikkaPaymentTypeListResponse =
  SikkaPaginatedResponse<SikkaPaymentType>;

// -----------------------------------------------------------------------------
// PMS User Types
//
// Provisional: surfaced to support the Eaglesoft-only `user` field on
// SikkaClaimPaymentRequest. The `/v4/pms_users` endpoint path is confirmed and
// uses the standard Sikka paginated envelope, but the per-item field set is
// pending written confirmation from Sikka support; treat as provisional.

/**
 * Sikka PMS user record.
 * Represents a user configured in the practice management system. Used to
 * resolve a valid value for the Eaglesoft-only `user` writeback field.
 *
 * Provisional shape: additional fields may be returned by the live API
 * (use `fields=get_all` on the endpoint to enumerate them).
 */
export type SikkaPmsUser = {
  first_name: string;
  href: string;
  last_name: string;
  practice_href: string;
  practice_id: string;
  status: string;
  user_id: string;
  user_name: string;
};

/**
 * Parameters for listing PMS users
 */
export type SikkaPmsUserListParams = {
  /**
   * Results per page
   */
  limit?: number;
  /**
   * Pagination offset
   */
  offset?: number;
  /**
   * Practice ID of office
   */
  practice_id?: string;
  /**
   * Filter by PMS user ID
   */
  user_id?: string;
};

/**
 * Response from the pms_users endpoint
 */
export type SikkaPmsUserListResponse = SikkaPaginatedResponse<SikkaPmsUser>;

// -----------------------------------------------------------------------------
// Practice Variable Types

/**
 * Sikka practice variable record.
 * Represents configurable values like appointment statuses, claim statuses,
 * and patient statuses from the practice management system.
 */
export type SikkaPracticeVariable = {
  description: string;
  href: string;
  practice_href: string;
  practice_id: string;
  service_name: string;
  value: string;
};

/**
 * Parameters for listing practice variables
 */
export type SikkaPracticeVariableListParams = {
  /**
   * Results per page
   */
  limit?: number;
  /**
   * Pagination offset
   */
  offset?: number;
  /**
   * Practice ID of office
   */
  practice_id?: string;
  /**
   * Service item as per the response
   */
  service_item?: string;
  /**
   * Service name filter (e.g. "Claim Status", "Appointment Status")
   */
  service_name?: string;
};

/**
 * Response from the practice_variables endpoint
 */
export type SikkaPracticeVariableListResponse =
  SikkaPaginatedResponse<SikkaPracticeVariable>;

// -----------------------------------------------------------------------------
// Insurance Company Details
// -----------------------------------------------------------------------------

/**
 * Sikka insurance company detail record.
 * Represents an insurance company associated with a practice.
 */
export type SikkaInsuranceCompanyDetail = {
  address_line1: string;
  beeper: string;
  cell: string;
  city: string;
  contact: string;
  default_plan: string;
  email1: string;
  email2: string;
  era_capable: string;
  ext1: string;
  ext2: string;
  ext3: string;
  fax1: string;
  fax2: string;
  href: string;
  insurance_company_id: string;
  insurance_company_name: string;
  notes: string;
  payer_id: string;
  payer_type: string;
  phone1: string;
  phone2: string;
  phone3: string;
  practice_href: string;
  practice_id: string;
  provider_practice_id: string;
  state: string;
  trojan_id: string;
  web_link: string;
  zipcode: string;
};

/**
 * Parameters for listing insurance company details
 */
export type SikkaInsuranceCompanyDetailListParams = {
  /**
   * Results per page
   */
  limit?: number;
  /**
   * Pagination offset
   */
  offset?: number;
  /**
   * Practice ID of office
   */
  practice_id?: string;
  /**
   * Insurance company ID in practice management system
   */
  insurance_company_id?: string;
  /**
   * Sort order for results
   */
  sort_by?: 'insurance_company_id' | 'insurance_company_name' | 'practice_id';
};

/**
 * Response from the insurance_company_details endpoint
 */
export type SikkaInsuranceCompanyDetailListResponse =
  SikkaPaginatedResponse<SikkaInsuranceCompanyDetail>;

// -----------------------------------------------------------------------------
// Subscribers
// -----------------------------------------------------------------------------

/**
 * Sikka subscriber record.
 * Represents insurance subscriber data associated with a patient in a practice.
 */
export type SikkaSubscriber = {
  address_line1: string;
  address_line2: string;
  birthdate: string;
  city: string;
  employer_name: string;
  family_deductible_reamining: string;
  firstname: string;
  gender: string;
  href: string;
  identification_type: string;
  individual_deductible_remaining: string;
  individual_used: string;
  individual_used_treatment_plan: string;
  insurance_company_href: string;
  insurance_company_id: string;
  insurance_effective_date: string;
  lastname: string;
  middlename: string;
  ortho_used: string;
  ortho_used_treatment_plan: string;
  patient_href: string;
  patient_id: string;
  patient_relation: string;
  practice_href: string;
  practice_id: string;
  salutation: string;
  state: string;
  subscriber_id: string;
  type: string;
  zipcode: string;
};

/**
 * Parameters for listing subscribers
 */
export type SikkaSubscriberListParams = {
  /**
   * Results per page
   */
  limit?: number;
  /**
   * Pagination offset
   */
  offset?: number;
  /**
   * Patient ID from practice
   */
  patient_id?: string;
  /**
   * Practice ID of office
   */
  practice_id?: string;
  /**
   * Subscriber ID of office
   */
  subscriber_id?: string;
  /**
   * Sort order for results
   */
  sort_by?: 'patient_id' | 'practice_id';
};

/**
 * Response from the subscribers endpoint
 */
export type SikkaSubscriberListResponse =
  SikkaPaginatedResponse<SikkaSubscriber>;

// -----------------------------------------------------------------------------
// Authorized Practices
// -----------------------------------------------------------------------------

/**
 * Sikka authorized practice record.
 * Represents a practice authorized for your app, including the Sikka practice
 * utility last refresh and data insert times.
 *
 * IMPORTANT: `practice_id` is NOT unique across offices — the live API can
 * return the same `practice_id` (e.g. "1") for every authorized office. Use
 * `office_id` (e.g. "D13303") as the unique identifier for a practice/office.
 *
 * Values such as `practice_management_system` are returned RAW from the
 * provider and are inconsistent in case/spelling across records (e.g.
 * "Opendental" vs "OpenDental"). The SDK does not normalize them; callers are
 * responsible for any normalization.
 */
export type SikkaAuthorizedPractice = {
  address: string;
  city: string;
  data_insert_date: string;
  data_synchronization_date: string;
  /**
   * Difference in minutes between the last PMS refresh and data insert.
   * May be absent on some records.
   */
  difference_in_minutes?: string;
  domain: string;
  /**
   * Email associated with the office. May be absent on some records.
   */
  email?: string;
  /**
   * Financial system name. May be absent for practices without a financial
   * system integration.
   */
  financial_system?: string;
  financial_system_refresh_date?: string;
  financial_system_version?: string;
  href: string;
  /**
   * Unique identifier for the office (e.g. "D13303"). Prefer this over
   * `practice_id`, which is NOT unique across offices.
   */
  office_id: string;
  partner_id?: string;
  /**
   * NOT unique across offices — the live API can return the same value (e.g.
   * "1") for multiple offices. Use `office_id` as the unique identifier.
   */
  practice_id: string;
  /**
   * Raw practice management system name from the provider. Inconsistent in
   * case/spelling (e.g. "Opendental" vs "OpenDental"); not normalized.
   */
  practice_management_system: string;
  practice_management_system_refresh_date: string;
  practice_management_system_refresh_date_time_zone?: string;
  practice_management_system_refresh_date_time_zone_utc_offset?: string;
  practice_management_system_version: string;
  practice_name: string;
  secret_key: string;
  state: string;
  zip: string;
};

/**
 * Parameters for listing authorized practices
 */
export type SikkaAuthorizedPracticeListParams = {
  /**
   * Financial system
   */
  financial_system?: string;
  /**
   * Financial system version
   */
  financial_system_version?: string;
  /**
   * Results per page
   */
  limit?: number;
  /**
   * Pagination offset
   */
  offset?: number;
  /**
   * Practice ID
   */
  practice_id?: string;
  /**
   * Practice management system
   */
  practice_management_system?: string;
  /**
   * Practice management system refresh date time zone
   */
  practice_management_system_refresh_date_time_zone?: string;
  /**
   * Practice management system version
   */
  practice_management_system_version?: string;
  /**
   * Practice name
   */
  practice_name?: string;
  /**
   * value should be 'all'. API returns by default practice id 1.
   * Use this parameter to get all practices.
   */
  show?: 'all';
  /**
   * Sort order for results
   */
  sort_by?: 'office_id' | 'practice_id';
};

/**
 * Response from the authorized_practices endpoint
 */
export type SikkaAuthorizedPracticeListResponse =
  SikkaPaginatedResponse<SikkaAuthorizedPractice>;

/**
 * A practice management system data sync status record from the
 * data_sync_status endpoint.
 *
 * Indicates whether the PMS integration is up to date. `status` should equal
 * `"refresh"` to confirm data received via the API is current. Check
 * `data_insert_date` for the latest data fetch time.
 *
 * IMPORTANT: `practice_id` is NOT unique across offices — use `office_id` as
 * the unique identifier for a practice/office.
 *
 * Values such as `practice_management_system` are returned RAW from the
 * provider and are inconsistent in case/spelling across records. The SDK does
 * not normalize them; callers are responsible for any normalization.
 */
export type SikkaDataSyncStatus = {
  data_insert_date: string;
  domain: string;
  /**
   * Unique identifier for the office (e.g. "D1000"). Prefer this over
   * `practice_id`, which is NOT unique across offices.
   */
  office_id: string;
  /**
   * NOT unique across offices — the live API can return the same value (e.g.
   * "1") for multiple offices. Use `office_id` as the unique identifier.
   */
  practice_id: string;
  /**
   * Raw practice management system name from the provider. Inconsistent in
   * case/spelling; not normalized.
   */
  practice_management_system: string;
  practice_management_system_refresh_date_time_zone?: string;
  practice_management_system_version: string;
  practice_name: string;
  /**
   * Sync status. Typically `"refresh"` (connected & up to date) or
   * `"not_refresh"` (unable to connect for more than 24 hours). Callers should
   * check that this equals `"refresh"` before trusting API data.
   */
  status: string;
};

/**
 * Parameters for listing data sync statuses
 */
export type SikkaDataSyncStatusListParams = {
  /**
   * Return practices refreshed within the last N minutes.
   */
  interval?: number;
  /**
   * Results per page
   */
  limit?: number;
  /**
   * Pagination offset
   */
  offset?: number;
  /**
   * Office ID from the authorized_practices API
   */
  office_id?: string;
  /**
   * Practice management system
   */
  practice_management_system?: string;
  /**
   * Practice name
   */
  practice_name?: string;
  /**
   * Sort order for results. Defaults to `office_id` on the API.
   */
  sort_by?: 'office_id' | 'practice_id';
  /**
   * Sync status filter (e.g. `"refresh"`, `"not_refresh"`)
   */
  status?: string;
};

/**
 * Response from the data_sync_status endpoint
 */
export type SikkaDataSyncStatusListResponse =
  SikkaPaginatedResponse<SikkaDataSyncStatus>;
