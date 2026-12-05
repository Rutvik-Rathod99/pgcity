import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class RentReceiptsScreen extends StatelessWidget {
  final AppState appState;

  const RentReceiptsScreen({super.key, required this.appState});

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final topInset = MediaQuery.paddingOf(context).top;
    final receipts = appState.rentReceipts;

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(6, topInset + 4, 16, 8),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(Icons.arrow_back_rounded, color: t.foreground),
                    onPressed: () => Navigator.pop(context),
                  ),
                  const SizedBox(width: 4),
                  Expanded(
                    child: Text(
                      'Rental Agreement & Receipts',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: EdgeInsets.fromLTRB(
                  16,
                  12,
                  16,
                  30 + MediaQuery.paddingOf(context).bottom,
                ),
                children: [
                  // 1. Digital Rental Agreement Card
                  AppGlassCard(
                    tone: AppGlassCardTone.elevated,
                    padding: EdgeInsets.all(t.cardPad),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Expanded(
                              child: Row(
                                children: [
                                  Container(
                                    padding: const EdgeInsets.all(8),
                                    decoration: BoxDecoration(
                                      color: t.success.bg,
                                      border: Border.all(
                                        color: t.success.border,
                                      ),
                                      borderRadius: BorderRadius.circular(
                                        t.controlRadius,
                                      ),
                                    ),
                                    child: Icon(
                                      Icons.verified_user_rounded,
                                      color: t.success.fg,
                                      size: 20,
                                    ),
                                  ),
                                  const SizedBox(width: 10),
                                  Expanded(
                                    child: Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          'Active Tenancy Agreement',
                                          style: AppTypography.titleSmall(
                                            color: t.foreground,
                                          ),
                                        ),
                                        Text(
                                          'Valid through May 2027 (11-Month Lock-in)',
                                          style: AppTypography.bodySmall(
                                            color: t.fgMuted,
                                          ).copyWith(fontSize: 10),
                                        ),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 8),
                            const AppStatusChip(
                              label: 'ACTIVE',
                              tone: AppStatusTone.success,
                            ),
                          ],
                        ),
                        const SizedBox(height: 14),
                        Divider(color: t.hairline),
                        const SizedBox(height: 8),

                        _buildAgreementRow(
                          'Property',
                          'Sunrise Luxury PG for Girls, Navrangpura',
                          t,
                        ),
                        _buildAgreementRow('Monthly Rent', '₹8,500 / month', t),
                        _buildAgreementRow(
                          'Security Deposit',
                          '₹10,000 (Refundable in Escrow)',
                          t,
                        ),
                        _buildAgreementRow(
                          'Notice Period',
                          '30 Days Mandatory',
                          t,
                        ),
                        _buildAgreementRow(
                          'Digital Signature',
                          'Verified by PGCity Operations',
                          t,
                        ),
                        const SizedBox(height: 14),

                        AppGlassButton(
                          label: 'Download Signed Agreement PDF',
                          icon: Icons.download_rounded,
                          variant: AppButtonVariant.bordered,
                          expand: true,
                          onPressed: () {
                            ScaffoldMessenger.of(context).showSnackBar(
                              const SnackBar(
                                content: Text(
                                  'Downloading digital rental agreement PDF...',
                                ),
                              ),
                            );
                          },
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),

                  // 2. Receipts List Header
                  Text(
                    'Payment & Invoice History',
                    style: AppTypography.titleMedium(color: t.foreground),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    'Official tax and rent receipts for HRA tax exemption claims.',
                    style: AppTypography.bodySmall(color: t.fgMuted),
                  ),
                  const SizedBox(height: 12),

                  // Receipts cards
                  for (final r in receipts)
                    AppGlassCard(
                      padding: EdgeInsets.all(t.cardPad),
                      margin: EdgeInsets.only(bottom: t.gridGap),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      r.monthYear,
                                      style: AppTypography.titleMedium(
                                        color: t.foreground,
                                      ),
                                    ),
                                    Text(
                                      'Invoice: ${r.invoiceId} · ${DateFormat('dd MMM yyyy').format(r.paidDate)}',
                                      style: AppTypography.monoLabel(
                                        color: t.fgMuted,
                                      ).copyWith(fontSize: 10),
                                    ),
                                  ],
                                ),
                              ),
                              const AppStatusChip(
                                label: 'PAID',
                                tone: AppStatusTone.success,
                              ),
                            ],
                          ),
                          const SizedBox(height: 10),

                          Container(
                            padding: const EdgeInsets.all(10),
                            decoration: BoxDecoration(
                              color: t.surfaceSubtle,
                              borderRadius: BorderRadius.circular(
                                t.controlRadius,
                              ),
                              border: Border.all(color: t.hairline),
                            ),
                            child: Column(
                              children: [
                                _buildInvoiceDetailRow(
                                  'Base Rent',
                                  CurrencyFormatter.format(r.amount),
                                  t,
                                ),
                                _buildInvoiceDetailRow(
                                  'Electricity (AC Units)',
                                  CurrencyFormatter.format(
                                    r.electricityCharges,
                                  ),
                                  t,
                                ),
                                _buildInvoiceDetailRow(
                                  'Maintenance & Wi-Fi',
                                  CurrencyFormatter.format(
                                    r.maintenanceCharges,
                                  ),
                                  t,
                                ),
                                Divider(color: t.hairline),
                                _buildInvoiceDetailRow(
                                  'Total Paid',
                                  CurrencyFormatter.format(r.totalPaid),
                                  t,
                                  isBold: true,
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 8),

                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(
                                'Ref: ${r.transactionReference}',
                                style: AppTypography.monoBadge(
                                  color: t.fgSubtle,
                                ).copyWith(fontSize: 9),
                              ),
                              AppGlassButton(
                                label: 'Download Receipt',
                                icon: Icons.receipt_long_rounded,
                                variant: AppButtonVariant.light,
                                isCompact: true,
                                onPressed: () {
                                  ScaffoldMessenger.of(context).showSnackBar(
                                    SnackBar(
                                      content: Text(
                                        'Downloading rent invoice ${r.invoiceId} for HRA claim.',
                                      ),
                                    ),
                                  );
                                },
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAgreementRow(String label, String value, AppAppearanceTokens t) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 3),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: AppTypography.bodySmall(color: t.fgMuted)),
          Flexible(
            child: Text(
              value,
              textAlign: TextAlign.end,
              style: AppTypography.titleSmall(
                color: t.foreground,
              ).copyWith(fontSize: 11),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildInvoiceDetailRow(
    String label,
    String value,
    AppAppearanceTokens t, {
    bool isBold = false,
  }) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 2),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            label,
            style: TextStyle(
              fontSize: 11,
              fontWeight: isBold ? FontWeight.bold : FontWeight.normal,
              color: t.fgMuted,
            ),
          ),
          Text(
            value,
            style: TextStyle(
              fontSize: 11,
              fontWeight: isBold ? FontWeight.bold : FontWeight.w600,
              color: isBold ? t.palette.text : t.foreground,
            ),
          ),
        ],
      ),
    );
  }
}
