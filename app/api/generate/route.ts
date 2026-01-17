import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { emailContent, sender, tone } = await request.json()

    if (!emailContent || emailContent.trim() === '') {
      return NextResponse.json(
        { error: 'Email content is required' },
        { status: 400 }
      )
    }

    // Use Anthropic API if available, otherwise fallback to rule-based
    const anthropicKey = process.env.ANTHROPIC_API_KEY

    if (anthropicKey) {
      try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': anthropicKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 1024,
            messages: [
              {
                role: 'user',
                content: `You are a professional email response assistant. Generate a ${tone} response to the following email${sender ? ` from ${sender}` : ''}.

Email to respond to:
${emailContent}

Generate a clear, well-structured email response that:
1. Addresses the sender's points appropriately
2. Maintains a ${tone} tone
3. Is concise but complete
4. Includes appropriate greeting and closing

Do not include subject line. Just provide the email body.`,
              },
            ],
          }),
        })

        const data = await response.json()

        if (data.content && data.content[0] && data.content[0].text) {
          return NextResponse.json({ response: data.content[0].text })
        }
      } catch (apiError) {
        console.error('Anthropic API error:', apiError)
        // Fall through to rule-based response
      }
    }

    // Fallback: Rule-based response generation
    const greeting = sender ? `Dear ${sender},` : 'Hello,'
    const toneMap: Record<string, string> = {
      professional: 'Thank you for your email. I have reviewed your message and would like to respond as follows:',
      friendly: 'Thanks so much for reaching out! I really appreciate you taking the time to write.',
      formal: 'I acknowledge receipt of your correspondence. Please find my response below:',
      casual: 'Hey! Thanks for the email.',
      brief: 'Thanks for your message.',
    }

    const closing = tone === 'casual'
      ? 'Cheers!'
      : tone === 'formal'
      ? 'Respectfully,'
      : 'Best regards,'

    const response = `${greeting}

${toneMap[tone] || toneMap.professional}

I appreciate you bringing this to my attention. Based on the information you provided, I would be happy to discuss this further and find the best way to proceed.

Please let me know if you have any questions or if there's anything else I can help you with.

${closing}

[Your Name]`

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Error generating response:', error)
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}
