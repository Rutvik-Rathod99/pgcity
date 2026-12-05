import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class RentCalculatorModal extends StatefulWidget {
  final PGModel pg;

  const RentCalculatorModal({super.key, required this.pg});

  @override
  State<RentCalculatorModal> createState() => _RentCalculatorModalState();
}

class _RentCalculatorModalState extends State<RentCalculatorModal> {
  int _selectedSharing = 2; // 1, 2, or 3 sharing
  double _electricityUnits = 75; // units/month
  final double _unitRate = 8.5; // ₹8.5 per unit
  bool _includeLaundry = true;
  final double _maintenanceFee = 350;

  double get _baseRent {
    if (_selectedSharing == 1) return widget.pg.monthlyRent * 1.4;
    if (_selectedSharing == 3) return widget.pg.monthlyRent * 0.85;
    return widget.pg.monthlyRent;
  }

  double get _electricityCost =>
      (_electricityUnits * _unitRate) / _selectedSharing;
  double get _laundryCost => _includeLaundry ? 450 : 0;
  double get _totalMonthlyPerPerson =>
      _baseRent +
      _electricityCost +
      _laundryCost +
      (_maintenanceFee / _selectedSharing);

  double get _depositPerPerson =>
      widget.pg.securityDeposit *
      (_selectedSharing == 1 ? 1.3 : (_selectedSharing == 3 ? 0.85 : 1.0));

  double get _upfrontMoveInCost => _totalMonthlyPerPerson + _depositPerPerson;

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      maxHeightFraction: 0.88,
      padding: EdgeInsets.fromLTRB(
        20,
        4,
        20,
        24 + MediaQuery.paddingOf(context).bottom,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const AppSheetDragHandle(),
          const SizedBox(height: 8),

          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'True Rent & Living Calculator',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                    Text(
                      'Estimate exact monthly outflow & move-in costs',
                      style: AppTypography.bodySmall(color: t.fgMuted),
                    ),
                  ],
                ),
              ),
              IconButton(
                icon: Icon(Icons.close_rounded, color: t.fgMuted),
                onPressed: () => Navigator.pop(context),
              ),
            ],
          ),
          const SizedBox(height: 12),

          Expanded(
            child: ListView(
              children: [
                // Highlight Total Monthly Card
                AppGlassCard(
                  tone: AppGlassCardTone.accent,
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    children: [
                      Text(
                        'TOTAL ESTIMATED MONTHLY OUTFLOW',
                        style: AppTypography.monoBadge(
                          color: t.palette.text,
                        ).copyWith(fontSize: 10),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        '${CurrencyFormatter.format(_totalMonthlyPerPerson)} / person',
                        style: AppTypography.monoPrice(
                          color: t.palette.text,
                        ).copyWith(fontSize: 24, fontWeight: FontWeight.w800),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        'Includes Rent + AC Electricity Split + Laundry + Maintenance',
                        textAlign: TextAlign.center,
                        style: AppTypography.bodySmall(
                          color: t.fgMuted,
                        ).copyWith(fontSize: 11),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),

                // 1. Sharing Selection
                Text(
                  '1. Select Room Sharing Type',
                  style: AppTypography.titleSmall(color: t.foreground),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [1, 2, 3].map((s) {
                    final isSel = _selectedSharing == s;
                    return Expanded(
                      child: Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 4),
                        child: AppGlassControl(
                          isPill: true,
                          isSelected: isSel,
                          padding: const EdgeInsets.symmetric(vertical: 10),
                          onTap: () => setState(() => _selectedSharing = s),
                          child: Center(
                            child: Text(
                              '$s Sharing',
                              style: TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w700,
                                color: isSel ? t.palette.text : t.fgMuted,
                              ),
                            ),
                          ),
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 16),

                // 2. Estimated Electricity AC Usage
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      '2. Estimated AC & Room Units',
                      style: AppTypography.titleSmall(color: t.foreground),
                    ),
                    Text(
                      '${_electricityUnits.toInt()} Units (${CurrencyFormatter.format(_electricityCost)}/person)',
                      style: AppTypography.monoPrice(
                        color: t.palette.text,
                      ).copyWith(fontSize: 12),
                    ),
                  ],
                ),
                Slider(
                  value: _electricityUnits,
                  min: 20,
                  max: 200,
                  divisions: 18,
                  activeColor: t.palette.solidBg,
                  onChanged: (val) => setState(() => _electricityUnits = val),
                ),
                const SizedBox(height: 8),

                // 3. Laundry & Housekeeping Service
                SwitchListTile(
                  title: Text(
                    'Doorstep Laundry & Ironing (+₹450/mo)',
                    style: AppTypography.bodyMedium(color: t.foreground),
                  ),
                  subtitle: Text(
                    'Twice-a-week wash & iron service',
                    style: AppTypography.bodySmall(color: t.fgMuted),
                  ),
                  value: _includeLaundry,
                  activeTrackColor: t.palette.solidBg,
                  contentPadding: EdgeInsets.zero,
                  onChanged: (v) => setState(() => _includeLaundry = v),
                ),
                const SizedBox(height: 12),

                // 4. Move-in Upfront Breakdown
                AppGlassCard(
                  tone: AppGlassCardTone.subtle,
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Upfront Move-In Cost Breakdown',
                        style: AppTypography.titleSmall(color: t.foreground),
                      ),
                      const SizedBox(height: 8),
                      _buildRow(
                        '1st Month Rent & Utilities',
                        CurrencyFormatter.format(_totalMonthlyPerPerson),
                        t,
                      ),
                      _buildRow(
                        'Refundable Security Deposit',
                        CurrencyFormatter.format(_depositPerPerson),
                        t,
                      ),
                      _buildRow('PGCity Booking Token (Deducted)', '₹1,000', t),
                      Divider(color: t.hairline),
                      _buildRow(
                        'Total Upfront Cash Needed',
                        CurrencyFormatter.format(_upfrontMoveInCost),
                        t,
                        isBold: true,
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),

          AppGlassButton(
            label: 'Close Calculator',
            expand: true,
            onPressed: () => Navigator.pop(context),
          ),
        ],
      ),
    );
  }

  Widget _buildRow(
    String label,
    String value,
    AppAppearanceTokens t, {
    bool isBold = false,
  }) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 3),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            label,
            style: TextStyle(
              fontSize: 12,
              fontWeight: isBold ? FontWeight.w700 : FontWeight.normal,
              color: isBold ? t.foreground : t.fgMuted,
            ),
          ),
          Text(
            value,
            style: TextStyle(
              fontSize: 12,
              fontWeight: isBold ? FontWeight.w800 : FontWeight.w600,
              color: isBold ? t.palette.text : t.foreground,
            ),
          ),
        ],
      ),
    );
  }
}
