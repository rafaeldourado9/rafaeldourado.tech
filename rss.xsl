<?xml version="1.0" encoding="UTF-8"?>
<!--
  Deixa o feed em /blog/rss.xml legível para quem abre o link direto no
  navegador, em vez de texto XML cru. Leitor de feed (Feedly, Inoreader etc.)
  ignora isso e continua lendo o XML normalmente: só o navegador aplica XSLT
  ao renderizar.
-->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/rss/channel">
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title><xsl:value-of select="title"/></title>
        <style>
          body { background:#08090a; color:#f7f8f8; margin:0; font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; }
          .wrap { max-width:720px; margin:0 auto; padding:48px 24px 80px; }
          .banner { border:1px solid rgba(255,255,255,.14); background:#101112; border-radius:12px; padding:18px 22px; margin-bottom:36px; }
          .banner p { margin:0 0 10px; color:#8a8f98; font-size:13px; }
          .banner a { color:#9aa4f2; text-decoration:none; font-size:13px; }
          .banner a:hover { text-decoration:underline; }
          h1 { font-size:28px; line-height:1.15; margin:0 0 10px; }
          .desc { color:#8a8f98; font-size:14px; margin:0 0 8px; }
          .count { color:#62666d; font-family:ui-monospace,"SF Mono",Menlo,monospace; font-size:11px; text-transform:uppercase; letter-spacing:.08em; margin:0 0 36px; }
          .item { border-top:1px solid rgba(255,255,255,.08); padding:20px 0; }
          .item a.title { color:#f7f8f8; text-decoration:none; font-size:16px; }
          .item a.title:hover { text-decoration:underline; }
          .meta { color:#62666d; font-size:11px; font-family:ui-monospace,"SF Mono",Menlo,monospace; margin-top:7px; }
          .item p { color:#8a8f98; font-size:14px; line-height:1.5; margin:8px 0 0; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="banner">
            <p>Isto é um feed RSS: cole este endereço no seu leitor de feed (Feedly, Inoreader, NetNewsWire etc.) para acompanhar as notícias sem visitar o site.</p>
            <a href="{link}">Ver o blog no site →</a>
          </div>

          <h1><xsl:value-of select="title"/></h1>
          <p class="desc"><xsl:value-of select="description"/></p>
          <p class="count"><xsl:value-of select="count(item)"/> notícias neste feed</p>

          <xsl:for-each select="item">
            <div class="item">
              <a class="title" href="{link}"><xsl:value-of select="title"/></a>
              <div class="meta">
                <xsl:value-of select="pubDate"/>
                <xsl:if test="source"> · <xsl:value-of select="source"/></xsl:if>
              </div>
              <xsl:if test="description">
                <p><xsl:value-of select="description"/></p>
              </xsl:if>
            </div>
          </xsl:for-each>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
