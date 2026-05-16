FROM sebp/elk

ARG LOGSTASH_CONF_DIR=/etc/logstash/conf.d

RUN rm ${LOGSTASH_CONF_DIR}/11-nginx.conf

COPY 02-beats-input.conf ${LOGSTASH_CONF_DIR}/
COPY 10-syslog.conf ${LOGSTASH_CONF_DIR}/
COPY 30-output.conf ${LOGSTASH_CONF_DIR}/
COPY elasticsearch.yml /etc/elasticsearch/
