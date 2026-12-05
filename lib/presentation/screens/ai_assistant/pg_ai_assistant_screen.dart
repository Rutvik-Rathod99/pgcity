import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/services/groq_ai_service.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/screens/pg_detail/pg_web_screen.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class PGAiAssistantScreen extends StatefulWidget {
  final AppState appState;
  final String? initialPrompt;

  const PGAiAssistantScreen({
    super.key,
    required this.appState,
    this.initialPrompt,
  });

  @override
  State<PGAiAssistantScreen> createState() => _PGAiAssistantScreenState();
}

class _PGAiAssistantScreenState extends State<PGAiAssistantScreen>
    with SingleTickerProviderStateMixin {
  final TextEditingController _textController = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  final FocusNode _focusNode = FocusNode();
  final List<AiChatMessage> _messages = [];
  bool _isLoading = false;
  bool _hasText = false;

  final List<Map<String, dynamic>> _quickPrompts = [
    {
      'icon': Icons.female_rounded,
      'text': 'Girls PG in Navrangpura under ₹8k',
      'query':
          'Show me the best Girls PG in Navrangpura under ₹8,000 with food',
    },
    {
      'icon': Icons.restaurant_rounded,
      'text': 'Pure Veg & Jain Meals',
      'query': 'Which PGs provide pure veg and Jain food options?',
    },
    {
      'icon': Icons.school_rounded,
      'text': 'Near LDCE & CEPT University',
      'query': 'Recommend top student PGs near LDCE and CEPT University',
    },
    {
      'icon': Icons.receipt_long_rounded,
      'text': 'Deposit & Notice Period Rules',
      'query':
          'Explain standard PG security deposit, notice period, and lock-in terms',
    },
    {
      'icon': Icons.bolt_rounded,
      'text': 'SG Highway Boys PG with AC',
      'query':
          'Best Boys PGs on SG Highway with high-speed Wi-Fi, AC, and food',
    },
  ];

  @override
  void initState() {
    super.initState();
    _textController.addListener(_onTextChanged);

    // Initial welcome message
    _messages.add(
      AiChatMessage(
        id: 'ai_welcome',
        text:
            '👋 **Hello! I am your PGCity AI Assistant.**\n\n'
            'I can help you find verified PGs across Ahmedabad & Gandhinagar, compare pricing, check food menus, calculate true rent, or answer local city questions.\n\n'
            'How can I help you today?',
        isUser: false,
        timestamp: DateTime.now(),
      ),
    );

    if (widget.initialPrompt != null && widget.initialPrompt!.isNotEmpty) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        _sendMessage(widget.initialPrompt!);
      });
    }
  }

  void _onTextChanged() {
    final hasText = _textController.text.trim().isNotEmpty;
    if (hasText != _hasText) {
      setState(() => _hasText = hasText);
    }
  }

  @override
  void dispose() {
    _textController.removeListener(_onTextChanged);
    _textController.dispose();
    _scrollController.dispose();
    _focusNode.dispose();
    super.dispose();
  }

  Future<void> _sendMessage(String text) async {
    final query = text.trim();
    if (query.isEmpty || _isLoading) return;

    _textController.clear();
    setState(() => _hasText = false);

    final userMsg = AiChatMessage(
      id: 'usr_${DateTime.now().millisecondsSinceEpoch}',
      text: query,
      isUser: true,
      timestamp: DateTime.now(),
    );

    setState(() {
      _messages.add(userMsg);
      _isLoading = true;
    });

    _scrollToBottom();

    final allPGs = widget.appState.allPGs;
    final reply = await GroqAiService.instance.sendMessage(
      userMessage: query,
      conversationHistory: _messages,
      availablePGs: allPGs,
    );

    if (mounted) {
      setState(() {
        _messages.add(reply);
        _isLoading = false;
      });
      _scrollToBottom();
    }
  }

  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent + 120,
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeOutCubic,
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final topInset = MediaQuery.paddingOf(context).top;

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(6, topInset + 4, 8, 8),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(
                      Icons.arrow_back_ios_new_rounded,
                      color: t.foreground,
                      size: 18,
                    ),
                    onPressed: () => Navigator.pop(context),
                  ),
                  Container(
                    width: 38,
                    height: 38,
                    decoration: BoxDecoration(
                      gradient: t.colorTheme.gradient,
                      borderRadius: BorderRadius.circular(t.controlRadius),
                      boxShadow: [
                        BoxShadow(
                          color: t.colorTheme.primary.withValues(alpha: 0.30),
                          blurRadius: 8,
                          offset: const Offset(0, 2),
                        ),
                      ],
                    ),
                    child: Center(
                      child: Icon(
                        Icons.auto_awesome_rounded,
                        color: t.palette.solidText,
                        size: 20,
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Row(
                          children: [
                            Text(
                              'PGCity AI',
                              style: AppTypography.titleMedium(
                                color: t.foreground,
                              ).copyWith(fontWeight: FontWeight.w700),
                            ),
                            const SizedBox(width: 6),
                            const AppStatusChip(
                              label: 'Smart AI',
                              tone: AppStatusTone.primary,
                            ),
                          ],
                        ),
                        const SizedBox(height: 2),
                        Row(
                          children: [
                            Container(
                              width: 7,
                              height: 7,
                              decoration: BoxDecoration(
                                color: t.success.fg,
                                shape: BoxShape.circle,
                              ),
                            ),
                            const SizedBox(width: 5),
                            Text(
                              'Online · Real-time PG Data',
                              style: TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.w500,
                                color: t.fgMuted,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    icon: Icon(
                      Icons.refresh_rounded,
                      color: t.fgMuted,
                      size: 22,
                    ),
                    tooltip: 'Reset Conversation',
                    onPressed: () {
                      setState(() {
                        _messages.clear();
                        _messages.add(
                          AiChatMessage(
                            id: 'ai_welcome_reset',
                            text:
                                '✨ Conversation reset. Ask me anything about student & professional PGs in Ahmedabad!',
                            isUser: false,
                            timestamp: DateTime.now(),
                          ),
                        );
                      });
                    },
                  ),
                ],
              ),
            ),

            // Quick Prompts Carousel
            Container(
              height: 46,
              padding: const EdgeInsets.symmetric(vertical: 5),
              decoration: BoxDecoration(
                color: t.surfaceSubtle,
                border: Border(bottom: BorderSide(color: t.hairline, width: 1)),
              ),
              child: ListView.separated(
                padding: const EdgeInsets.symmetric(horizontal: 14),
                scrollDirection: Axis.horizontal,
                itemCount: _quickPrompts.length,
                separatorBuilder: (_, _) => const SizedBox(width: 8),
                itemBuilder: (context, idx) {
                  final item = _quickPrompts[idx];
                  return AppGlassControl(
                    isPill: true,
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 5,
                    ),
                    onTap: () => _sendMessage(item['query'] as String),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          item['icon'] as IconData,
                          size: 13,
                          color: t.palette.text,
                        ),
                        const SizedBox(width: 6),
                        Text(
                          item['text'] as String,
                          style: TextStyle(
                            fontSize: 11.5,
                            fontWeight: FontWeight.w600,
                            color: t.foreground,
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),
            ),

            // Message Thread
            Expanded(
              child: ListView.builder(
                controller: _scrollController,
                padding: const EdgeInsets.fromLTRB(14, 16, 14, 16),
                itemCount: _messages.length + (_isLoading ? 1 : 0),
                itemBuilder: (context, index) {
                  if (index == _messages.length && _isLoading) {
                    return _buildLoadingBubble(t);
                  }
                  final msg = _messages[index];
                  return _buildMessageBubble(msg, t);
                },
              ),
            ),

            // Redesigned Integrated Text Input Box
            _buildInputBar(t),
          ],
        ),
      ),
    );
  }

  Widget _buildInputBar(AppAppearanceTokens t) {
    return AppGlassChromeBar(
      padding: const EdgeInsets.fromLTRB(14, 8, 14, 12),
      border: Border(top: BorderSide(color: t.isGlass ? t.border : t.hairline)),
      child: SafeArea(
        top: false,
        child: Container(
          decoration: BoxDecoration(
            color: t.surfaceControl,
            borderRadius: BorderRadius.circular(26),
            border: Border.all(
              color: _focusNode.hasFocus ? t.palette.solidBg : t.borderStrong,
              width: _focusNode.hasFocus ? 1.5 : 1,
            ),
          ),
          padding: const EdgeInsets.fromLTRB(14, 3, 6, 3),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Icon(Icons.auto_awesome_rounded, size: 18, color: t.palette.text),
              const SizedBox(width: 8),
              Expanded(
                child: TextField(
                  controller: _textController,
                  focusNode: _focusNode,
                  textCapitalization: TextCapitalization.sentences,
                  keyboardType: TextInputType.multiline,
                  minLines: 1,
                  maxLines: 4,
                  style: TextStyle(
                    fontSize: 13.5,
                    height: 1.3,
                    color: t.foreground,
                    fontWeight: FontWeight.w400,
                  ),
                  decoration: InputDecoration(
                    hintText: widget.appState.tr('ask_ai_hint'),
                    hintStyle: TextStyle(fontSize: 12.5, color: t.fgSubtle),
                    isDense: true,
                    filled: false,
                    fillColor: Colors.transparent,
                    border: InputBorder.none,
                    enabledBorder: InputBorder.none,
                    focusedBorder: InputBorder.none,
                    errorBorder: InputBorder.none,
                    disabledBorder: InputBorder.none,
                    focusedErrorBorder: InputBorder.none,
                    contentPadding: const EdgeInsets.symmetric(
                      horizontal: 2,
                      vertical: 10,
                    ),
                  ),
                  onSubmitted: (val) => _sendMessage(val),
                ),
              ),
              if (_hasText)
                GestureDetector(
                  onTap: () {
                    _textController.clear();
                    setState(() => _hasText = false);
                  },
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    child: Icon(
                      Icons.cancel_rounded,
                      size: 16,
                      color: t.fgSubtle,
                    ),
                  ),
                ),
              GestureDetector(
                onTap: _hasText && !_isLoading
                    ? () => _sendMessage(_textController.text)
                    : null,
                child: AnimatedContainer(
                  duration: const Duration(milliseconds: 200),
                  width: 36,
                  height: 36,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: _hasText ? t.colorTheme.gradient : null,
                    color: _hasText ? null : t.surfaceSubtle,
                    boxShadow: _hasText
                        ? [
                            BoxShadow(
                              color: t.colorTheme.primary.withValues(
                                alpha: 0.35,
                              ),
                              blurRadius: 8,
                              offset: const Offset(0, 2),
                            ),
                          ]
                        : null,
                  ),
                  child: Center(
                    child: Icon(
                      Icons.arrow_upward_rounded,
                      color: _hasText ? t.palette.solidText : t.fgSubtle,
                      size: 20,
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMessageBubble(AiChatMessage msg, AppAppearanceTokens t) {
    final isUser = msg.isUser;
    final allPGs = widget.appState.allPGs;

    return Padding(
      padding: const EdgeInsets.only(bottom: 16),
      child: Column(
        crossAxisAlignment: isUser
            ? CrossAxisAlignment.end
            : CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: isUser
                ? MainAxisAlignment.end
                : MainAxisAlignment.start,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // AI Avatar
              if (!isUser) ...[
                Container(
                  width: 32,
                  height: 32,
                  margin: const EdgeInsets.only(top: 2),
                  decoration: BoxDecoration(
                    gradient: t.colorTheme.gradient,
                    borderRadius: BorderRadius.circular(10),
                    boxShadow: [
                      BoxShadow(
                        color: t.colorTheme.primary.withValues(alpha: 0.25),
                        blurRadius: 6,
                        offset: const Offset(0, 2),
                      ),
                    ],
                  ),
                  child: Center(
                    child: Icon(
                      Icons.auto_awesome_rounded,
                      color: t.palette.solidText,
                      size: 16,
                    ),
                  ),
                ),
                const SizedBox(width: 10),
              ],

              // Message Body Bubble
              Flexible(
                child: Container(
                  padding: const EdgeInsets.fromLTRB(16, 12, 16, 12),
                  decoration: BoxDecoration(
                    color: isUser ? t.palette.solidBg : t.surface,
                    borderRadius: BorderRadius.only(
                      topLeft: Radius.circular(isUser ? t.cardRadius : 4),
                      topRight: Radius.circular(t.cardRadius),
                      bottomLeft: Radius.circular(t.cardRadius),
                      bottomRight: Radius.circular(isUser ? 4 : t.cardRadius),
                    ),
                    border: isUser ? null : Border.all(color: t.border),
                    boxShadow: t.cardShadows,
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      _buildFormattedText(msg.text, isUser, t),
                      const SizedBox(height: 6),
                      Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            _formatTime(msg.timestamp),
                            style: TextStyle(
                              fontSize: 10,
                              color: isUser
                                  ? t.palette.solidText.withValues(alpha: 0.78)
                                  : t.fgSubtle,
                            ),
                          ),
                          if (!isUser) ...[
                            const SizedBox(width: 10),
                            InkWell(
                              borderRadius: BorderRadius.circular(4),
                              onTap: () {
                                Clipboard.setData(
                                  ClipboardData(text: msg.text),
                                );
                                ScaffoldMessenger.of(context).showSnackBar(
                                  const SnackBar(
                                    content: Text(
                                      'Response copied to clipboard',
                                    ),
                                    duration: Duration(seconds: 1),
                                  ),
                                );
                              },
                              child: Padding(
                                padding: const EdgeInsets.all(2),
                                child: Icon(
                                  Icons.copy_rounded,
                                  size: 13,
                                  color: t.fgSubtle,
                                ),
                              ),
                            ),
                          ],
                        ],
                      ),
                    ],
                  ),
                ),
              ),

              // User Avatar
              if (isUser) ...[
                const SizedBox(width: 10),
                Container(
                  width: 32,
                  height: 32,
                  margin: const EdgeInsets.only(top: 2),
                  decoration: BoxDecoration(
                    color: t.palette.softBg,
                    border: Border.all(color: t.palette.softBorder),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Center(
                    child: Icon(
                      Icons.person_rounded,
                      color: t.palette.text,
                      size: 18,
                    ),
                  ),
                ),
              ],
            ],
          ),

          // Referenced PG Recommendation Cards
          if (msg.referencedPGIds.isNotEmpty) ...[
            const SizedBox(height: 10),
            Padding(
              padding: const EdgeInsets.only(left: 42),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: msg.referencedPGIds.map((pgId) {
                  final matched = allPGs.where((p) => p.id == pgId).firstOrNull;
                  if (matched == null) return const SizedBox.shrink();
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: AppGlassCard(
                      padding: const EdgeInsets.all(10),
                      borderRadius: t.controlRadius + 2,
                      borderColor: t.palette.softBorder,
                      onTap: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (_) => PGWebScreen(
                              pg: matched,
                              appState: widget.appState,
                            ),
                          ),
                        );
                      },
                      child: Row(
                        children: [
                          ClipRRect(
                            borderRadius: BorderRadius.circular(8),
                            child: Image.network(
                              matched.photos.first,
                              width: 48,
                              height: 48,
                              fit: BoxFit.cover,
                              errorBuilder: (context, error, stackTrace) =>
                                  Container(
                                    width: 48,
                                    height: 48,
                                    color: t.palette.softBg,
                                    child: Icon(
                                      Icons.apartment_rounded,
                                      color: t.palette.text,
                                      size: 20,
                                    ),
                                  ),
                            ),
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  matched.name,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: TextStyle(
                                    fontSize: 13,
                                    fontWeight: FontWeight.w700,
                                    color: t.foreground,
                                  ),
                                ),
                                const SizedBox(height: 2),
                                Text(
                                  '${matched.locality} · ₹${matched.monthlyRent.toInt()}/mo',
                                  style: TextStyle(
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: t.palette.text,
                                  ),
                                ),
                              ],
                            ),
                          ),
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 8,
                              vertical: 4,
                            ),
                            decoration: BoxDecoration(
                              color: t.palette.solidBg,
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                Text(
                                  'View',
                                  style: TextStyle(
                                    color: t.palette.solidText,
                                    fontSize: 11,
                                    fontWeight: FontWeight.bold,
                                  ),
                                ),
                                const SizedBox(width: 2),
                                Icon(
                                  Icons.arrow_forward_rounded,
                                  color: t.palette.solidText,
                                  size: 12,
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                }).toList(),
              ),
            ),
          ],
        ],
      ),
    );
  }

  Widget _buildLoadingBubble(AppAppearanceTokens t) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 32,
            height: 32,
            decoration: BoxDecoration(
              gradient: t.colorTheme.gradient,
              borderRadius: BorderRadius.circular(10),
            ),
            child: Center(
              child: Icon(
                Icons.auto_awesome_rounded,
                color: t.palette.solidText,
                size: 16,
              ),
            ),
          ),
          const SizedBox(width: 10),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: t.surface,
              borderRadius: BorderRadius.only(
                topLeft: const Radius.circular(4),
                topRight: Radius.circular(t.cardRadius),
                bottomLeft: Radius.circular(t.cardRadius),
                bottomRight: Radius.circular(t.cardRadius),
              ),
              border: Border.all(color: t.border),
              boxShadow: t.cardShadows,
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                SizedBox(
                  width: 14,
                  height: 14,
                  child: CircularProgressIndicator(
                    strokeWidth: 2,
                    valueColor: AlwaysStoppedAnimation<Color>(t.palette.text),
                  ),
                ),
                const SizedBox(width: 10),
                Text(
                  'PGCity AI is researching...',
                  style: TextStyle(
                    fontSize: 12.5,
                    fontStyle: FontStyle.italic,
                    color: t.fgMuted,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  String _formatTime(DateTime dt) {
    final hour = dt.hour % 12 == 0 ? 12 : dt.hour % 12;
    final minute = dt.minute.toString().padLeft(2, '0');
    final period = dt.hour >= 12 ? 'PM' : 'AM';
    return '$hour:$minute $period';
  }

  Widget _buildFormattedText(String text, bool isUser, AppAppearanceTokens t) {
    if (isUser) {
      return SelectableText(
        text,
        style: TextStyle(
          fontSize: 13.5,
          height: 1.45,
          color: t.palette.solidText,
          fontWeight: FontWeight.w400,
        ),
      );
    }

    final lines = text.split('\n');
    final List<Widget> widgets = [];

    for (var line in lines) {
      final trimmed = line.trim();
      if (trimmed.isEmpty) {
        widgets.add(const SizedBox(height: 6));
        continue;
      }

      // Heading ### or ## or #
      if (trimmed.startsWith('### ')) {
        widgets.add(
          Padding(
            padding: const EdgeInsets.only(top: 6, bottom: 3),
            child: Text(
              trimmed.substring(4),
              style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.bold,
                color: t.palette.text,
              ),
            ),
          ),
        );
        continue;
      } else if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
        final title = trimmed.replaceFirst(RegExp(r'^#+\s*'), '');
        widgets.add(
          Padding(
            padding: const EdgeInsets.only(top: 8, bottom: 4),
            child: Text(
              title,
              style: TextStyle(
                fontSize: 14.5,
                fontWeight: FontWeight.w800,
                color: t.foreground,
              ),
            ),
          ),
        );
        continue;
      }

      // Bullet points & Numbered lists
      final isBullet =
          trimmed.startsWith('• ') ||
          trimmed.startsWith('- ') ||
          (trimmed.startsWith('* ') && !trimmed.startsWith('**'));
      final isNumberList = RegExp(r'^\d+\.\s+').hasMatch(trimmed);

      if (isBullet || isNumberList) {
        String bulletContent;
        String bulletPrefix;
        if (isNumberList) {
          final match = RegExp(r'^(\d+\.)\s+').firstMatch(trimmed);
          bulletPrefix = match?.group(1) ?? '1.';
          bulletContent = trimmed.substring(match?.end ?? 0);
        } else {
          bulletPrefix = '•';
          bulletContent = trimmed.substring(2);
        }

        widgets.add(
          Padding(
            padding: const EdgeInsets.only(bottom: 4),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '$bulletPrefix ',
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.bold,
                    color: t.palette.text,
                  ),
                ),
                Expanded(child: _buildRichSpanText(bulletContent, t)),
              ],
            ),
          ),
        );
        continue;
      }

      // Normal paragraph line
      widgets.add(
        Padding(
          padding: const EdgeInsets.only(bottom: 4),
          child: _buildRichSpanText(trimmed, t),
        ),
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: widgets,
    );
  }

  Widget _buildRichSpanText(String rawText, AppAppearanceTokens t) {
    final spans = <InlineSpan>[];
    final regex = RegExp(r'(\*\*.*?\*\*|\*.*?\*|`.*?`)');
    int lastIndex = 0;

    for (final match in regex.allMatches(rawText)) {
      if (match.start > lastIndex) {
        spans.add(
          TextSpan(
            text: rawText.substring(lastIndex, match.start),
            style: TextStyle(
              fontSize: 13.5,
              height: 1.45,
              color: t.foreground,
              fontWeight: FontWeight.w400,
            ),
          ),
        );
      }

      final matchedText = match.group(0)!;
      if (matchedText.startsWith('**') && matchedText.endsWith('**')) {
        final boldContent = matchedText.substring(2, matchedText.length - 2);
        spans.add(
          TextSpan(
            text: boldContent,
            style: TextStyle(
              fontSize: 13.5,
              height: 1.45,
              color: t.foreground,
              fontWeight: FontWeight.w700,
            ),
          ),
        );
      } else if (matchedText.startsWith('*') && matchedText.endsWith('*')) {
        final italicContent = matchedText.substring(1, matchedText.length - 1);
        spans.add(
          TextSpan(
            text: italicContent,
            style: TextStyle(
              fontSize: 13.5,
              height: 1.45,
              fontStyle: FontStyle.italic,
              color: t.fgMuted,
            ),
          ),
        );
      } else if (matchedText.startsWith('`') && matchedText.endsWith('`')) {
        final codeContent = matchedText.substring(1, matchedText.length - 1);
        spans.add(
          WidgetSpan(
            alignment: PlaceholderAlignment.middle,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1.5),
              margin: const EdgeInsets.symmetric(horizontal: 2),
              decoration: BoxDecoration(
                color: t.palette.softBg,
                borderRadius: BorderRadius.circular(4),
              ),
              child: Text(
                codeContent,
                style: TextStyle(
                  fontSize: 11.5,
                  fontFamily: 'monospace',
                  fontWeight: FontWeight.w600,
                  color: t.palette.text,
                ),
              ),
            ),
          ),
        );
      }

      lastIndex = match.end;
    }

    if (lastIndex < rawText.length) {
      spans.add(
        TextSpan(
          text: rawText.substring(lastIndex),
          style: TextStyle(
            fontSize: 13.5,
            height: 1.45,
            color: t.foreground,
            fontWeight: FontWeight.w400,
          ),
        ),
      );
    }

    return SelectableText.rich(TextSpan(children: spans));
  }
}
