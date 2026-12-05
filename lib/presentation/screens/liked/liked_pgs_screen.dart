import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/screens/pg_detail/pg_web_screen.dart';
import 'package:pgcity/presentation/widgets/appearance_quick_controls.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';
import 'package:pgcity/presentation/widgets/pg_preview_card.dart';

class LikedPGsScreen extends StatelessWidget {
  final AppState appState;

  const LikedPGsScreen({super.key, required this.appState});

  @override
  Widget build(BuildContext context) {
    final liked = appState.likedPGs;
    final t = context.tokens;

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(
                16,
                MediaQuery.of(context).padding.top + 10,
                14,
                12,
              ),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'PGCITY / SAVED',
                          style: AppTypography.monoBadge(
                            color: t.palette.text,
                          ).copyWith(fontSize: 9.5, letterSpacing: 0.7),
                        ),
                        Text(
                          appState.tr('shortlisted_title'),
                          style: AppTypography.displaySmall(
                            color: t.foreground,
                          ),
                        ),
                      ],
                    ),
                  ),
                  AppStatusChip(
                    label: '${liked.length} SAVED',
                    tone: AppStatusTone.primary,
                  ),
                  const SizedBox(width: 8),
                  ThemeTogglePill(appState: appState, compact: true),
                ],
              ),
            ),
            Expanded(
              child: liked.isEmpty
                  ? Center(
                      child: Padding(
                        padding: const EdgeInsets.all(24),
                        child: AppGlassCard(
                          child: Column(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Container(
                                width: 64,
                                height: 64,
                                decoration: BoxDecoration(
                                  color: t.palette.softBg,
                                  shape: BoxShape.circle,
                                  border: Border.all(
                                    color: t.palette.softBorder,
                                  ),
                                ),
                                child: Icon(
                                  Icons.favorite_border_rounded,
                                  size: 30,
                                  color: t.palette.text,
                                ),
                              ),
                              const SizedBox(height: 16),
                              Text(
                                appState.tr('no_liked_title'),
                                style: AppTypography.displaySmall(
                                  color: t.foreground,
                                ),
                                textAlign: TextAlign.center,
                              ),
                              const SizedBox(height: 8),
                              Text(
                                appState.tr('no_liked_subtitle'),
                                style: AppTypography.bodyMedium(
                                  color: t.fgMuted,
                                ),
                                textAlign: TextAlign.center,
                              ),
                            ],
                          ),
                        ),
                      ),
                    )
                  : ListView.separated(
                      padding: EdgeInsets.fromLTRB(16, 14, 16, 24 + t.pageGap),
                      itemCount: liked.length,
                      separatorBuilder: (_, _) => SizedBox(height: t.gridGap),
                      itemBuilder: (context, index) {
                        final pg = liked[index];
                        return PGPreviewCard(
                          pg: pg,
                          isLiked: true,
                          onToggleLike: () => appState.toggleLike(pg.id),
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) =>
                                    PGWebScreen(pg: pg, appState: appState),
                              ),
                            );
                          },
                        );
                      },
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
