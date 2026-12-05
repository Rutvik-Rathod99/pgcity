import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/data/models/chat_message_model.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class PGLandlordChatScreen extends StatefulWidget {
  final PGModel pg;
  final AppState appState;

  const PGLandlordChatScreen({
    super.key,
    required this.pg,
    required this.appState,
  });

  @override
  State<PGLandlordChatScreen> createState() => _PGLandlordChatScreenState();
}

class _PGLandlordChatScreenState extends State<PGLandlordChatScreen> {
  final TextEditingController _msgController = TextEditingController();
  final ScrollController _scrollController = ScrollController();

  static const List<String> _quickInquiries = [
    'Schedule a visit tomorrow 4 PM',
    'Are 2-sharing AC rooms vacant?',
    'Is Jain food prepared separately?',
    'Is two-wheeler parking available?',
    'What is the security deposit policy?',
  ];

  @override
  void dispose() {
    _msgController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  void _sendMessage([String? presetText]) {
    final text = presetText ?? _msgController.text.trim();
    if (text.isEmpty) return;

    _msgController.clear();
    widget.appState.sendChatMessage(widget.pg.id, text, widget.pg.name);

    Future.delayed(const Duration(milliseconds: 100), () {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 250),
          curve: Curves.easeOut,
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final messages = widget.appState.getChatForPG(widget.pg.id, widget.pg.name);

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(
                8,
                MediaQuery.of(context).padding.top + 8,
                8,
                10,
              ),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(Icons.arrow_back_rounded, color: t.foreground),
                    onPressed: () => Navigator.pop(context),
                  ),
                  Container(
                    width: 36,
                    height: 36,
                    decoration: BoxDecoration(
                      color: t.palette.solidBg,
                      shape: BoxShape.circle,
                    ),
                    child: Icon(
                      Icons.person_rounded,
                      color: t.palette.solidText,
                      size: 20,
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '${widget.pg.name} Manager',
                          style: AppTypography.titleSmall(color: t.foreground),
                          overflow: TextOverflow.ellipsis,
                        ),
                        Row(
                          children: [
                            Container(
                              width: 6,
                              height: 6,
                              decoration: BoxDecoration(
                                color: t.success.fg,
                                shape: BoxShape.circle,
                              ),
                            ),
                            const SizedBox(width: 4),
                            Text(
                              'Verified Landlord · Online',
                              style: AppTypography.bodySmall(
                                color: t.fgMuted,
                              ).copyWith(fontSize: 10),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    icon: Icon(Icons.phone_rounded, color: t.palette.text),
                    tooltip: 'Call Manager',
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text(
                            'Calling Property Manager at ${widget.pg.contactNumber}',
                          ),
                          backgroundColor: t.palette.solidBg,
                        ),
                      );
                    },
                  ),
                ],
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(vertical: 8),
              decoration: BoxDecoration(
                color: t.surfaceSubtle,
                border: Border(bottom: BorderSide(color: t.hairline)),
              ),
              child: SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 14),
                child: Row(
                  children: _quickInquiries.map((inq) {
                    return Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: AppGlassControl(
                        isPill: true,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 6,
                        ),
                        onTap: () => _sendMessage(inq),
                        child: Text(
                          inq,
                          style: AppTypography.bodySmall(
                            color: t.foreground,
                          ).copyWith(fontSize: 11, fontWeight: FontWeight.w500),
                        ),
                      ),
                    );
                  }).toList(),
                ),
              ),
            ),
            Expanded(
              child: ListView.builder(
                controller: _scrollController,
                padding: const EdgeInsets.fromLTRB(16, 16, 16, 16),
                itemCount: messages.length,
                itemBuilder: (context, index) {
                  final msg = messages[index];
                  final isUser = msg.sender == MessageSender.user;

                  return Align(
                    alignment: isUser
                        ? Alignment.centerRight
                        : Alignment.centerLeft,
                    child: Container(
                      margin: const EdgeInsets.only(bottom: 12),
                      constraints: BoxConstraints(
                        maxWidth: MediaQuery.of(context).size.width * 0.78,
                      ),
                      padding: const EdgeInsets.symmetric(
                        horizontal: 14,
                        vertical: 10,
                      ),
                      decoration: BoxDecoration(
                        color: isUser ? t.palette.solidBg : t.surface,
                        borderRadius: BorderRadius.only(
                          topLeft: Radius.circular(t.controlRadius),
                          topRight: Radius.circular(t.controlRadius),
                          bottomLeft: Radius.circular(
                            isUser ? t.controlRadius : 4,
                          ),
                          bottomRight: Radius.circular(
                            isUser ? 4 : t.controlRadius,
                          ),
                        ),
                        border: isUser ? null : Border.all(color: t.border),
                        boxShadow: t.cardShadows,
                      ),
                      child: Column(
                        crossAxisAlignment: isUser
                            ? CrossAxisAlignment.end
                            : CrossAxisAlignment.start,
                        children: [
                          Text(
                            msg.text,
                            style: AppTypography.bodyMedium(
                              color: isUser
                                  ? t.palette.solidText
                                  : t.foreground,
                            ).copyWith(fontSize: 13, height: 1.35),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            DateFormat('hh:mm a').format(msg.timestamp),
                            style: TextStyle(
                              fontSize: 9,
                              color: isUser
                                  ? t.palette.solidText.withValues(alpha: 0.72)
                                  : t.fgSubtle,
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
            AppGlassChromeBar(
              border: Border(top: BorderSide(color: t.hairline)),
              padding: EdgeInsets.fromLTRB(
                16,
                10,
                16,
                MediaQuery.of(context).padding.bottom + 10,
              ),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      decoration: BoxDecoration(
                        color: t.surfaceControl,
                        borderRadius: BorderRadius.circular(24),
                        border: Border.all(
                          color: t.isGlass ? t.borderStrong : t.border,
                        ),
                      ),
                      child: TextField(
                        controller: _msgController,
                        style: TextStyle(fontSize: 13, color: t.foreground),
                        decoration: InputDecoration(
                          hintText: 'Type an inquiry message...',
                          hintStyle: TextStyle(color: t.fgMuted),
                          filled: false,
                          border: InputBorder.none,
                          enabledBorder: InputBorder.none,
                          focusedBorder: InputBorder.none,
                          contentPadding: const EdgeInsets.symmetric(
                            horizontal: 16,
                            vertical: 10,
                          ),
                        ),
                        onSubmitted: (_) => _sendMessage(),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Container(
                    decoration: BoxDecoration(
                      color: t.palette.solidBg,
                      shape: BoxShape.circle,
                    ),
                    child: IconButton(
                      icon: Icon(
                        Icons.send_rounded,
                        color: t.palette.solidText,
                        size: 18,
                      ),
                      onPressed: () => _sendMessage(),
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
}
